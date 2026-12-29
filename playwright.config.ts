import { defineConfig } from '@playwright/test'
import { randomBytes } from 'node:crypto'
process.env.PAPERLAB_TEST_SECRET ??= randomBytes(32).toString('hex')
const baseURL = 'http://127.0.0.1:3090'
export default defineConfig({
  testDir: 'tests',
  timeout: 60000,
  workers: 2,
  use: { baseURL, launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined } },
  webServer: {
    command: 'npm start -- -H 127.0.0.1 -p 3090',
    url: baseURL,
    env: {
      AUTH_SECRET: process.env.PAPERLAB_TEST_SECRET,
      X_CLIENT_ID: 'local-test-app',
      X_CLIENT_SECRET: 'local-test-client',
    },
    reuseExistingServer: false,
    timeout: 120000,
  },
})
