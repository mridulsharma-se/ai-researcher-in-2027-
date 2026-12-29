import { defineConfig } from '@playwright/test'
const baseURL = process.env.TEST_URL || 'http://127.0.0.1:3090'
export default defineConfig({
  testDir: 'tests',
  timeout: 60000,
  workers: 2,
  use: { baseURL, launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined } },
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: 'npm start -- -H 127.0.0.1 -p 3090',
        url: baseURL,
        reuseExistingServer: true,
        timeout: 120000,
      },
})
