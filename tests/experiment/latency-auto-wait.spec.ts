import { test, expect } from '@playwright/test';
import { loginWithSimulatedLatency } from './simulated-latency';

test('імітована затримка: твердження очікування', async ({
  page,
}, testInfo) => {
  await loginWithSimulatedLatency(page, testInfo.repeatEachIndex);

  await expect(page).toHaveURL(/inventory\.html/);
});
