import dotenv from 'dotenv';
dotenv.config({ path: '.env' });
import { defineBddConfig } from 'playwright-bdd';
import { defineConfig, devices } from '@playwright/test';

const bddTestDir = defineBddConfig({
  paths: ['src/features/**/*.feature'],
  require: ['src/steps/**/*.ts', 'src/fixtures/**/*.ts'],
});

const browserConfig = {
  ...devices['Desktop Chrome'],
  viewport: { width: 1920, height: 1080 },
} as const;

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],

  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: {
      mode: 'retain-on-failure',
      size: { width: 1920, height: 1080 },
    },
    headless: process.env.CI ? true : false,
  },

  projects: [
    {
      name: 'bdd-tests',
      testDir: bddTestDir,
      use: browserConfig,
    },
    {
      name: 'non-bdd-tests',
      testDir: 'tests/non-bdd',
      use: {
        ...browserConfig,
        baseURL: process.env.BASE_URL,
      },
    },
  ],
});
