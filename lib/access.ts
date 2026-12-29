import { parseCookie, stringifySetCookie } from 'cookie'
import * as oauth from 'oauth4webapi'
import { followPage } from './follow-page'
import {
  accessCookie,
  accessSeconds,
  flowCookie,
  flowSeconds,
  signCookie,
  verifyCookie,
} from './session.mjs'

type Settings = {
  creator: string
  origin: string
  X_CLIENT_ID?: string
  X_CLIENT_SECRET?: string
  AUTH_SECRET?: string
}

const xServer = {
  issuer: 'https://x.com',
  token_endpoint: 'https://api.x.com/2/oauth2/token',
}
const callback = '/auth/x/callback'
const publicFiles = new Set(['/icon.svg', '/creator.svg', '/social.jpg', '/robots.txt'])
const headers = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
}

// Carry only local course paths through OAuth. Never reflect arbitrary URLs or query strings.
function destination(path: unknown) {
  return typeof path === 'string' &&
    /^\/(?:roadmap(?:\/[a-z-]+)?|resources|book|guide|toolkit|about|paperlab-2027\.pdf)\/?$/.test(path)
    ? path
    : '/'
}

function redirect(location: string) {
  return new Response(null, { status: 303, headers: { ...headers, Location: location } })
}

function locked(next: string, error?: string) {
  const search = new URLSearchParams()
  if (next !== '/') search.set('next', next)
  if (error) search.set('error', error)
  return redirect('/follow' + (search.size ? '?' + search : ''))
}

async function followsCreator(
  client: oauth.Client,
  settings: Settings,
  params: URLSearchParams,
  verifier: string,
  send: typeof fetch,
) {
  const response = await oauth.authorizationCodeGrantRequest(
    xServer,
    client,
    oauth.ClientSecretBasic(settings.X_CLIENT_SECRET!),
    params,
    settings.origin + callback,
    verifier,
    { signal: AbortSignal.timeout(10000), [oauth.customFetch]: send },
  )
  const token = await oauth.processAuthorizationCodeResponse(xServer, client, response)
  // A single user-context lookup. No list pagination or social write permission.
  const lookup = await send(
    'https://api.x.com/2/users/by/username/' + settings.creator + '?user.fields=connection_status',
    {
      headers: { Authorization: 'Bearer ' + token.access_token },
      signal: AbortSignal.timeout(10000),
      redirect: 'error',
      cache: 'no-store',
    },
  )
  if (!lookup.ok) throw Error('X user lookup failed')
  const { data, errors } = await lookup.json()
  if (errors?.length || data?.username?.toLowerCase() !== settings.creator.toLowerCase())
    throw Error('X returned an incomplete user')
  return Array.isArray(data.connection_status) && data.connection_status.includes('following')
}

// A null response allows the host to serve the protected page or asset.
export async function gate(
  request: Request,
  settings: Settings,
  send: typeof fetch = fetch,
): Promise<Response | null> {
  const {
    creator,
    origin,
    AUTH_SECRET: secret,
    X_CLIENT_ID: clientId,
    X_CLIENT_SECRET: clientSecret,
  } = settings
  const url = new URL(request.url)
  const path = url.pathname
  if (publicFiles.has(path)) return null
  if (!/^[a-z0-9_]{1,15}$/i.test(creator))
    return new Response('Invalid site configuration', { status: 503, headers })
  const cookies = parseCookie(request.headers.get('cookie') || '')
  const next = destination(url.searchParams.get('next'))
  const secure = origin.startsWith('https://')
  const cookie = (name: string, value: string, maxAge: number) =>
    stringifySetCookie({ name, value, path: '/', maxAge, secure, httpOnly: true, sameSite: 'lax' })
  const authorized =
    secret &&
    secret.length >= 32 &&
    clientId &&
    clientSecret &&
    (await verifyCookie(cookies[accessCookie], secret, creator, accessCookie))
  if (authorized) {
    if (path === '/follow' || path === '/auth/x' || path === callback) return redirect(next)
    return null
  }
  if (path === '/follow') {
    return new Response(followPage(creator, next, url.searchParams.get('error')), {
      headers: {
        ...headers,
        'Content-Type': 'text/html; charset=utf-8',
        'Referrer-Policy': 'same-origin',
        'Content-Security-Policy':
          "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self' https://x.com",
      },
    })
  }
  if (path !== '/auth/x' && path !== callback) return locked(destination(path))
  if (
    !secret ||
    secret.length < 32 ||
    !clientId ||
    !clientSecret ||
    (!secure && !/^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(origin))
  )
    return locked(next, 'setup')

  const client = { client_id: clientId }
  if (path === '/auth/x') {
    if (request.method !== 'POST' || request.headers.get('origin') !== origin)
      return locked(next, 'expired')
    const state = oauth.generateRandomState()
    const verifier = oauth.generateRandomCodeVerifier()
    const params = new URLSearchParams({
      client_id: clientId,
      response_type: 'code',
      scope: 'tweet.read users.read follows.read',
      redirect_uri: origin + callback,
      state,
      code_challenge: await oauth.calculatePKCECodeChallenge(verifier),
      code_challenge_method: 'S256',
    })
    const response = redirect('https://x.com/i/oauth2/authorize?' + params)
    const flow = await signCookie(secret, creator, flowCookie, { state, verifier, next })
    response.headers.append('Set-Cookie', cookie(flowCookie, flow, flowSeconds))
    return response
  }

  const flow = await verifyCookie(cookies[flowCookie], secret, creator, flowCookie)
  const target = destination(flow?.next)
  if (
    request.method !== 'GET' ||
    !flow ||
    typeof flow.state !== 'string' ||
    typeof flow.verifier !== 'string' ||
    flow.state !== url.searchParams.get('state')
  )
    return locked(target, 'expired')
  let response: Response
  try {
    const params = oauth.validateAuthResponse(xServer, client, url, flow.state)
    if (await followsCreator(client, settings, params, flow.verifier, send)) {
      response = redirect(target)
      const session = await signCookie(secret, creator, accessCookie)
      response.headers.append('Set-Cookie', cookie(accessCookie, session, accessSeconds))
    } else {
      response = locked(target, 'missing')
    }
  } catch {
    response = locked(
      target,
      url.searchParams.get('error') === 'access_denied' ? 'canceled' : 'unavailable',
    )
  }
  response.headers.append('Set-Cookie', cookie(flowCookie, '', 0))
  return response
}
