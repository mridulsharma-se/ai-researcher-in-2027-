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
  X_CLIENT_ID: 'local-client',
  X_CLIENT_SECRET: 'local-secret',
  AUTH_SECRET: randomBytes(32).toString('hex'),
}

test('one follow screen on desktop and phones, with no local unlock', async ({ page }, info) => {
  await page.addInitScript(() => localStorage.setItem('ai-research-2027:v1', '{"onboarded":true}'))
  await page.goto('/')
  await expect(page).toHaveURL(/\/follow$/)
  await expect(page.getByRole('heading')).toHaveText('Follow to continue')
  const follow = page.getByRole('link', { name: 'Follow on X' })
  await expect(follow).toHaveAttribute('href', 'https://x.com/intent/follow?screen_name=' + site.creator)
  await expect(page.locator('a,button,input')).toHaveCount(2)
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: width === 1440 ? 880 : 700 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    if (process.env.SNAPSHOTS)
      await page.screenshot({ path: info.outputPath('follow-' + width + '.png') })
  }
})

test('unverified direct requests including PDFs and chapter data stay locked', async ({ request }) => {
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
    '/roadmap/may.rsc',
  ]) {
    const res = await request.get(path, {
      maxRedirects: 0,
      headers: { cookie: 'paperlab_access=invalid' },
    })
    expect(res.status(), path).toBe(303)
    expect(res.headers().location).toContain('/follow')
    expect(res.headers()['cache-control']).toContain('no-store')
  }
})

async function begin(next = '/roadmap/may') {
  const res = await gate(
    new Request(origin + '/auth/x?next=' + encodeURIComponent(next), {
      method: 'POST',
      headers: { origin },
    }),
    settings,
  )
  const link = new URL(res!.headers.get('location')!)
  expect(link.origin + link.pathname).toBe('https://x.com/i/oauth2/authorize')
  expect(link.searchParams.get('code_challenge_method')).toBe('S256')
  expect(link.searchParams.get('redirect_uri')).toBe(origin + '/auth/x/callback')
  expect(link.searchParams.get('scope')).toBe('tweet.read users.read follows.read')
  const state = link.searchParams.get('state')
  const cookie = res!.headers.get('set-cookie')!.split(';')[0]
  return { cookie, state }
}

for (const result of [
  'following',
  'followed_by',
  'follow_request_sent',
  'none',
  'outage',
  'wrong-user',
  'denied',
  'wrong-state',
]) {
  test('X callback with ' + result, async () => {
    const { cookie, state } = await begin()
    const code = result === 'denied' ? 'error=access_denied' : 'code=local-code'
    let calls = 0
    const fakeX: typeof fetch = async (url, init) => {
      calls++
      if (String(url) === 'https://api.x.com/2/oauth2/token' && init?.method === 'POST') {
        return Response.json({ access_token: 'example-token', token_type: 'bearer', expires_in: 7200 })
      }
      if (result === 'outage') return new Response(null, { status: 429 })
      if (
        String(url) !==
          'https://api.x.com/2/users/by/username/' + site.creator + '?user.fields=connection_status' ||
        new Headers(init?.headers).get('authorization') !== 'Bearer example-token'
      )
        throw Error('Unexpected request')
      return Response.json({
        data: {
          username: result === 'wrong-user' ? 'other' : site.creator,
          connection_status:
            result === 'none' ? undefined : [result === 'wrong-user' ? 'following' : result],
        },
      })
    }
    const link =
      origin + '/auth/x/callback?' + code + '&state=' + (result === 'wrong-state' ? 'invalid' : state)
    const response = await gate(new Request(link, { headers: { cookie } }), settings, fakeX)
    const cookies = response!.headers.getSetCookie().map((x) => parseSetCookie(x))
    const session = cookies.find((c) => c.name === accessCookie)
    expect(calls).toBe(['denied', 'wrong-state'].includes(result) ? 0 : 2)
    if (result === 'following') {
      expect(response!.headers.get('location')).toBe('/roadmap/may')
      expect(session).toMatchObject({ secure: true, httpOnly: true, sameSite: 'lax', maxAge: 43200 })
      const req = new Request(origin + '/guide', {
        headers: { cookie: accessCookie + '=' + session!.value },
      })
      expect(await gate(req, settings)).toBeNull()
      expect(await gate(req, { ...settings, creator: 'another' })).not.toBeNull()
      expect(await gate(req, { ...settings, AUTH_SECRET: undefined })).not.toBeNull()
    } else {
      expect(session).toBeUndefined()
      const reason =
        (
          {
            'wrong-state': 'expired',
            denied: 'canceled',
            outage: 'unavailable',
            'wrong-user': 'unavailable',
          } as Record<string, string>
        )[result] || 'missing'
      expect(response!.headers.get('location')).toContain('error=' + reason)
    }
  })
}
test('no credentials and cross-site starts cannot issue a session', async () => {
  const path = origin + '/auth/x?next=//example.org'
  const res = await gate(new Request(path, { method: 'POST', headers: { origin } }), {
    origin,
    creator: site.creator,
  })
  expect(res!.headers.get('location')).toBe('/follow?error=setup')
  const other = await gate(
    new Request(path, { method: 'POST', headers: { origin: 'https://other.example' } }),
    settings,
  )
  expect(other!.headers.get('location')).toBe('/follow?error=expired')
})

test('Check follow starts a read-only X authorization in the current tab', async ({ page }) => {
  await page.goto('/roadmap/january')
  const currentOrigin = new URL(page.url()).origin
  // Stop the redirect at the local server. Never send test credentials to X.
  await page.route('**/auth/x?*', async (route) => {
    const response = await route.fetch({ maxRedirects: 0 })
    await route.fulfill({
      status: 200,
      contentType: 'text/plain',
      body: response.headers().location,
      headers: { 'set-cookie': response.headers()['set-cookie'] || '' },
    })
  })
  await page.getByRole('button', { name: 'Check follow' }).click()
  const location = await page.locator('body').innerText()
  expect(location).toMatch(/^https:\/\/x\.com\/i\/oauth2\/authorize\?/)
  const params = new URL(location).searchParams
  expect(params.get('redirect_uri')).toBe(currentOrigin + '/auth/x/callback')
  expect(params.get('scope')).toBe('tweet.read users.read follows.read')
  await page.goto(currentOrigin + '/auth/x/callback?error=access_denied&state=' + params.get('state'))
  await expect(page.getByRole('alert')).toContainText('verification was canceled')
  await expect(page).toHaveURL(/next=%2Froadmap%2Fjanuary/)
})
