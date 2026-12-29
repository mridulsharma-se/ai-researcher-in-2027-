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

test('follow button opens X and automatically unlocks the site', async ({ page }, info) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/follow$/)
  await expect(page.getByRole('heading')).toHaveText('Follow @Senpaisaysbye')
  const follow = page.getByRole('link', { name: /Follow @Senpaisaysbye on X/ })
  await expect(follow).toHaveAttribute(
    'href',
    'https://x.com/intent/follow?screen_name=' + site.creator,
  )
  await expect(page.getByText(/continue automatically/)).toBeVisible()
  await expect(page.getByRole('textbox')).toHaveCount(0)
  const [popup] = await Promise.all([page.waitForEvent('popup'), follow.click()])
  await expect(popup).toHaveURL(/x\.com\/intent\/follow/)
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: /Learn AI Research From Zero/ })).toBeVisible()
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: width === 1440 ? 880 : 700 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    if (process.env.SNAPSHOTS)
      await page.screenshot({ path: info.outputPath('follow-' + width + '.png') })
  }
})

test('follow click unlocks the requested page and keeps a signed session', async () => {
  const form = new FormData()
  form.set('next', '/roadmap/may')
  const response = await gate(
    new Request(origin + '/follow-complete', {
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

test('rejects cross-site and non-POST unlock attempts', async () => {
  const form = new FormData()
  form.set('next', '/roadmap/may')
  const crossSite = await gate(
    new Request(origin + '/follow-complete', {
      method: 'POST',
      headers: { origin: 'https://other.example' },
      body: form,
    }),
    settings,
  )
  expect(crossSite?.headers.get('location')).toContain('/follow?next=%2Froadmap%2Fmay')
  const getAttempt = await gate(
    new Request(origin + '/follow-complete?next=%2Froadmap%2Fmay'),
    settings,
  )
  expect(getAttempt?.headers.get('location')).toContain('/follow?next=%2Froadmap%2Fmay')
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
