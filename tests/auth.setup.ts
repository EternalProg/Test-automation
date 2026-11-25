import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { USERS } from './data/users';

export const STANDARD_AUTH_FILE = '.auth/standard.json';

// Вхід виконується один раз; стан сесії зберігається й завантажується в усі тести
setup('вхід стандартного користувача', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(USERS.standard.username, USERS.standard.password);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: STANDARD_AUTH_FILE });
});
