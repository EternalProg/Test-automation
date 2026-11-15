import { test, expect } from '@playwright/test';
import { USERS } from '../data';

// Крок 6, п. 4-5: очікувальне твердження замість паузи.
test('вхід повільного користувача: твердження очікування', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
});
