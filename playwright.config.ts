import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const customChromium = '/opt/pw-browsers/chromium';
const BASE_URL = 'http://localhost:4321';

// Serves the built dist/ (run `npm run build` first).
export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: BASE_URL,
    launchOptions: existsSync(customChromium) ? { executablePath: customChromium } : {},
  },
  webServer: {
    command: 'npx astro preview --port 4321',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
  },
});
