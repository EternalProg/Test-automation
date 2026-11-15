import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Експерименти (кроки 6-7 методички) запускаються окремою конфігурацією
  testIgnore: ['**/experiment/**'],
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    // Swag Labs використовує атрибут data-test замість data-testid
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
