import { test, expect } from '@playwright/test';
import { USERS } from '../data';

// Крок 6, п. 6: та сама пауза, збільшена до 5000 мс.
test('вхід повільного користувача: пауза 5000 мс', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.waitForTimeout(5000);

  expect(page.url()).toMatch(/inventory\.html/);
});
