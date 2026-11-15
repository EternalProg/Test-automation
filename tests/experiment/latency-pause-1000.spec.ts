import { test, expect } from '@playwright/test';
import { loginWithSimulatedLatency } from './simulated-latency';

test('імітована затримка: пауза 1000 мс', async ({ page }, testInfo) => {
  await loginWithSimulatedLatency(page, testInfo.repeatEachIndex);

  await page.waitForTimeout(1000);

  expect(page.url()).toMatch(/inventory\.html/);
});
