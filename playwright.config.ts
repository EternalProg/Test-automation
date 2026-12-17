import {
  defineConfig,
  devices,
  type PlaywrightTestConfig,
} from '@playwright/test';

export const AUTH_FILE = '.auth/standard.json';

export const baseConfig: PlaywrightTestConfig = {
  testDir: './tests',
  testIgnore: ['**/unit/**', '**/experiment/**'],
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }], ['allure-playwright']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    // Swag Labs використовує атрибут data-test замість data-testid
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    // Проєкт підготовки: один раз входить і зберігає стан автентифікації
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
};

export default defineConfig(baseConfig);
