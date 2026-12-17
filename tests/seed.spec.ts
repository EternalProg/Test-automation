import { test, expect } from './fixtures';
import { USERS } from './data/users';

// Початковий тест для агентів Playwright: приводить застосунок Swag Labs у стан після входу
test.describe('Seed', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('seed: вхід стандартного користувача до каталогу', async ({
    page,
    loginPage,
  }) => {
    await loginPage.open();
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
