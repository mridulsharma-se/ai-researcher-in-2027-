import { parseCookie, stringifySetCookie } from 'cookie'
import { followPage, postPage } from './follow-page'
import { accessCookie, accessSeconds, signCookie, verifyCookie } from './session.mjs'

type Settings = {
  creator: string
  origin: string
  AUTH_SECRET?: string
}

const headers = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
}
const publicFiles = new Set(['/icon.svg', '/creator.svg', '/social.jpg', '/robots.txt'])

function destination(path: unknown) {
  return typeof path === 'string' &&
    /^\/(?:roadmap(?:\/[a-z-]+)?|resources|book|guide|toolkit|about|paperlab-2027\.pdf)\/?$/.test(path)
    ? path
    : '/'
}
function redirect(location: string) {
  return new Response(null, { status: 303, headers: { ...headers, Location: location } })
}
function locked(next: string, error?: string, stage = 'follow') {
  const search = new URLSearchParams()
  if (next !== '/') search.set('next', next)
  if (error) search.set('error', error)
  return redirect('/' + stage + (search.size ? '?' + search : ''))
}

export async function gate(request: Request, settings: Settings): Promise<Response | null> {
  const { creator, origin, AUTH_SECRET: secret } = settings
  const url = new URL(request.url)
  const path = url.pathname
  if (publicFiles.has(path)) return null
  if (!/^[a-z0-9_]{1,15}$/i.test(creator))
    return new Response('Invalid site configuration', { status: 503, headers })

  const cookies = parseCookie(request.headers.get('cookie') || '')
  const authorized =
    secret &&
    secret.length >= 32 &&
    (await verifyCookie(cookies[accessCookie], secret, creator, accessCookie))
  if (authorized) {
    if (path === '/follow' || path === '/post-link' || path === '/unlock')
      return redirect(destination(url.searchParams.get('next')))
    return null
  }

  if (path === '/follow') {
    const next = destination(url.searchParams.get('next'))
    return new Response(followPage(creator, next), {
      headers: {
        ...headers,
        'Content-Type': 'text/html; charset=utf-8',
        'Referrer-Policy': 'same-origin',
        'Content-Security-Policy':
          "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self' https://x.com",
      },
    })
  }

  if (path === '/post-link') {
    const next = destination(url.searchParams.get('next'))
    return new Response(postPage(creator, next, url.searchParams.get('error')), {
      headers: {
        ...headers,
        'Content-Type': 'text/html; charset=utf-8',
        'Referrer-Policy': 'same-origin',
        'Content-Security-Policy':
          "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self' https://x.com",
      },
    })
  }

  if (path === '/unlock') {
    if (request.method !== 'POST' || request.headers.get('origin') !== origin)
      return locked('/', 'expired')
    if (!secret || secret.length < 32) return locked('/', 'setup', 'post-link')
    let form: FormData
    try {
      form = await request.formData()
    } catch {
      return locked('/', 'expired')
    }
    const next = destination(form.get('next'))
    const post = form.get('post_url')
    if (typeof post !== 'string' || !validXPost(post)) return locked(next, 'invalid', 'post-link')
    const session = await signCookie(secret, creator, accessCookie, { postUrl: post })
    const response = redirect(next)
    const secure = origin.startsWith('https://')
    response.headers.append(
      'Set-Cookie',
      stringifySetCookie({
        name: accessCookie,
        value: session,
        path: '/',
        maxAge: accessSeconds,
        secure,
        httpOnly: true,
        sameSite: 'lax',
      }),
    )
    return response
  }

  return locked(destination(path))
}

function validXPost(value: string) {
  if (value.length > 500) return false
  try {
    const url = new URL(value.trim())
    return (
      ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'].includes(url.hostname.toLowerCase()) &&
      /^\/(?:[A-Za-z0-9_]{1,15})\/status\/\d+\/?$/.test(url.pathname) &&
      !url.search &&
      !url.hash
    )
  } catch {
    return false
  }
}
