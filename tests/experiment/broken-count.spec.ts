import { test, expect } from '@playwright/test';
import { login } from '../helpers';

// Крок 7: навмисно зламаний тест (очікується 7 товарів замість 6) для вивчення діагностики.
test('каталог містить сім товарів (навмисна помилка)', async ({ page }) => {
  await login(page);

  await expect(page.getByTestId('inventory-item')).toHaveCount(7);
});
