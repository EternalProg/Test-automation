import { expect, type Page } from '@playwright/test';
import { USERS } from './data';

type Credentials = { readonly username: string; readonly password: string };

/** Виконує вхід і чекає переходу до каталогу товарів. */
export async function login(
  page: Page,
  user: Credentials = USERS.standard,
): Promise<void> {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user.username);
  await page.getByPlaceholder('Password').fill(user.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}
