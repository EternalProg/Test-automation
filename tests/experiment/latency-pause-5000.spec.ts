import { test, expect } from '@playwright/test';
import { loginWithSimulatedLatency } from './simulated-latency';

test('імітована затримка: пауза 5000 мс', async ({ page }, testInfo) => {
  await loginWithSimulatedLatency(page, testInfo.repeatEachIndex);

  await page.waitForTimeout(5000);

  expect(page.url()).toMatch(/inventory\.html/);
});
