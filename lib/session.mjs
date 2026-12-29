import { SignJWT, jwtVerify } from 'jose'

export const accessCookie = 'paperlab_access'
export const accessSeconds = 12 * 60 * 60
export const flowCookie = 'paperlab_flow'
export const flowSeconds = 10 * 60

export async function signCookie(secret, creator, purpose, claims = {}) {
  const seconds = purpose === accessCookie ? accessSeconds : flowSeconds
  return new SignJWT(claims)
    .setProtectedHeader({ alg: 'HS256' })
    .setAudience(creator.toLowerCase())
    .setIssuer(purpose)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + seconds)
    .sign(new TextEncoder().encode(secret))
}

export async function verifyCookie(value, secret, creator, purpose) {
  if (!value) return null
  try {
    const { payload } = await jwtVerify(value, new TextEncoder().encode(secret), {
      algorithms: ['HS256'],
      issuer: purpose,
      audience: creator.toLowerCase(),
      requiredClaims: ['exp', 'iat'],
    })
    return payload
  } catch {
    return null
  }
}
