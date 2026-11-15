import { test, expect } from '@playwright/test';
import { USERS } from '../data';

// Крок 6, п. 2-3: явна пауза 1000 мс + одноразове твердження над значенням.
// Тест навмисно ненадійний: performance_glitch_user відповідає із затримкою.
test('вхід повільного користувача: пауза 1000 мс', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.waitForTimeout(1000);

  // Звичайне твердження над отриманим значенням не чекає й виконується один раз
  expect(page.url()).toMatch(/inventory\.html/);
});
