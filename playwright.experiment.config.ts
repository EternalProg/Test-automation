import { defineConfig, devices } from '@playwright/test';

// Окрема конфігурація для експериментів: тут тести навмисно нестабільні або зламані
export default defineConfig({
  testDir: './tests/experiment',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  outputDir: 'test-results-experiment',
  reporter: [['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on',
    actionTimeout: 10_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
