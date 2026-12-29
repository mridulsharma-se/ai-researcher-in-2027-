import { test, expect } from '@playwright/test'
import { randomBytes } from 'node:crypto'
import { parseSetCookie } from 'cookie'
import { gate } from '../lib/access'
import { accessCookie } from '../lib/session.mjs'
import { site } from '../data/site'

const origin = 'https://guide.example'
const settings = {
  origin,
  creator: site.creator,
  AUTH_SECRET: randomBytes(32).toString('hex'),
}

test('follow screen comes first, then the post-link page has no follow button', async ({
  page,
}, info) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/follow$/)
  await expect(page.getByRole('heading')).toHaveText('Follow @Senpaisaysbye')
  await expect(page.getByRole('link', { name: /Follow @Senpaisaysbye on X/ })).toHaveAttribute(
    'href',
    'https://x.com/intent/follow?screen_name=' + site.creator,
  )
  await expect(page.getByLabel('Paste the link to the @Senpaisaysbye post you came from.')).toHaveCount(
    0,
  )
  await page.getByRole('link', { name: 'Continue' }).click()
  await expect(page).toHaveURL(/\/post-link$/)
  await expect(page.getByRole('heading')).toHaveText('Almost there.')
  await expect(page.getByLabel('Paste the link to the @Senpaisaysbye post you came from.')).toBeVisible()
  await expect(page.getByRole('link', { name: /Follow @Senpaisaysbye on X/ })).toHaveCount(0)
  await expect(page.getByText(/honor system/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Unlock PaperLab' })).toBeVisible()
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: width === 1440 ? 880 : 700 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    if (process.env.SNAPSHOTS)
      await page.screenshot({ path: info.outputPath('follow-' + width + '.png') })
  }
})

test('unlocked visitor reaches the original page and keeps a signed session', async () => {
  const form = new FormData()
  form.set('next', '/roadmap/may')
  form.set('post_url', 'https://x.com/Senpaisaysbye/status/123456789')
  const response = await gate(
    new Request(origin + '/unlock', {
      method: 'POST',
      headers: { origin },
      body: form,
    }),
    settings,
  )
  expect(response?.status).toBe(303)
  expect(response?.headers.get('location')).toBe('/roadmap/may')
  const session = parseSetCookie(response!.headers.get('set-cookie')!)
  expect(session).toMatchObject({ secure: true, httpOnly: true, sameSite: 'lax', maxAge: 43200 })
  const request = new Request(origin + '/guide', {
    headers: { cookie: accessCookie + '=' + session.value },
  })
  expect(await gate(request, settings)).toBeNull()
  expect(await gate(request, { ...settings, creator: 'another' })).not.toBeNull()
  expect(await gate(request, { ...settings, AUTH_SECRET: undefined })).not.toBeNull()
})

test('rejects invalid post URLs and cross-site form submissions', async () => {
  for (const post of [
    'https://x.com.example.org/Senpaisaysbye/status/123',
    'https://x.com/Senpaisaysbye',
    'javascript:alert(1)',
  ]) {
    const form = new FormData()
    form.set('next', '/roadmap/may')
    form.set('post_url', post)
    const response = await gate(
      new Request(origin + '/unlock', {
        method: 'POST',
        headers: { origin },
        body: form,
      }),
      settings,
    )
    expect(response?.headers.get('location')).toContain('/post-link?next=%2Froadmap%2Fmay&error=invalid')
    expect(response?.headers.get('set-cookie')).toBeNull()
  }
  const form = new FormData()
  form.set('post_url', 'https://x.com/name/status/123')
  const crossSite = await gate(
    new Request(origin + '/unlock', {
      method: 'POST',
      headers: { origin: 'https://other.example' },
      body: form,
    }),
    settings,
  )
  expect(crossSite?.headers.get('location')).toContain('error=expired')
})

test('keeps direct pages, chapters and PDF behind the follow gate', async ({ request }) => {
  for (const path of [
    '/',
    '/guide',
    '/roadmap',
    '/resources',
    '/toolkit',
    '/book',
    '/about',
    '/roadmap/may',
    '/paperlab-2027.pdf',
  ]) {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(303)
    expect(response.headers().location).toContain('/follow')
  }
})
