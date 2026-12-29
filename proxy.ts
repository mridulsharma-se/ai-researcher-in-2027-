import { NextResponse, type NextRequest } from 'next/server'
import { gate } from './lib/access'
import { site } from './data/site'

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const local = site.origin === 'http://localhost:3000' && /^(localhost|127\.0\.0\.1):\d+$/.test(host)
  const origin = local ? 'http://' + host : site.origin
  const response = await gate(request, {
    creator: site.creator,
    origin,
    X_CLIENT_ID: process.env.X_CLIENT_ID,
    X_CLIENT_SECRET: process.env.X_CLIENT_SECRET,
    AUTH_SECRET: process.env.AUTH_SECRET,
  })
  if (response) {
    // Next.js requires absolute Location values for proxy redirects.
    const location = response.headers.get('Location')
    if (location?.startsWith('/')) response.headers.set('Location', new URL(location, request.url).href)
    return response
  }
  const result = NextResponse.next()
  result.headers.set('Cache-Control', 'private, no-store')
  return result
}
