import { test as base } from '@playwright/test'
import { site } from '../data/site'
import { accessCookie, signCookie } from '../lib/session.mjs'

export { expect } from '@playwright/test'

// These tests only run against the loopback server with its per-run signing key.
export const test = base.extend({
  storageState: async ({ baseURL }, provide) => {
    const value = await signCookie(process.env.PAPERLAB_TEST_SECRET!, site.creator, accessCookie)
    await provide({
      cookies: [
        {
          name: accessCookie,
          value,
          domain: new URL(baseURL!).hostname,
          path: '/',
          httpOnly: true,
          expires: -1,
          sameSite: 'Lax',
          secure: false,
        },
      ],
      origins: [],
    })
  },
})
