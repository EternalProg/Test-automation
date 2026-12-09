import { defineConfig, devices } from '@playwright/test';
import { AUTH_FILE, baseConfig } from './playwright.config';

// Конфігурація Варіанта 1: кросбраузерний прогін у трьох рушіях (Chromium, Firefox, WebKit)
export default defineConfig({
  ...baseConfig,
  projects: [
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
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
