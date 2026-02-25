import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
  
    baseURL: process.env.BASE_URL ?? 'https://nqa1.myactivehealth.com',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    launchOptions: {
      args: [
        '--disable-notifications',
        '--disable-geolocation', 
        '--disable-web-security'
      ]
}
  },

  timeout: 300000,

  projects: [
    // --- Authentication setup (runs first) ---
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },

    // --- Main browser tests (depend on setup) ---
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Reuse the authenticated session saved by the setup project
        storageState: 'data/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});
