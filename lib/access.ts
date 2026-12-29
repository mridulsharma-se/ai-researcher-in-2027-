import { stringifySetCookie } from 'cookie'
import { accessCookie, accessSeconds } from './session.mjs'

type Settings = { creator: string; origin: string; AUTH_SECRET?: string }
const headers = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'same-origin', 'X-Content-Type-Options': 'nosniff' }
const publicFiles = new Set(['/icon.svg', '/creator.svg', '/avatar.jpg', '/avatar.webp', '/avatar-fixed.webp', '/social.jpg', '/robots.txt'])

function redirect(location: string) {
  return new Response(null, { status: 303, headers: { ...headers, Location: location } })
}

export async function gate(request: Request, settings: Settings): Promise<Response | null> {
  const { creator, origin } = settings
  const url = new URL(request.url)
  const path = url.pathname
  if (publicFiles.has(path)) return null
  if (!/^[a-z0-9_]{1,15}$/i.test(creator))
    return new Response('Invalid site configuration', { status: 503, headers })

  if (path === '/follow') return redirect('/')
  if (path === '/follow-complete') {
    if (request.method !== 'POST' || request.headers.get('origin') !== origin)
      return redirect('/')
    const response = redirect('/')
    response.headers.append('Set-Cookie', stringifySetCookie({
      name: accessCookie, value: '1', path: '/', maxAge: accessSeconds,
      secure: origin.startsWith('https://'), httpOnly: false, sameSite: 'lax',
    }))
    return response
  }
  return null
}
