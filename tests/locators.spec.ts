import { test, expect } from '@playwright/test';

// Крок 2: п'ять способів знайти поле імені користувача.
// Кожен локатор має вказувати рівно на один і той самий елемент.
test.describe('Локатори поля імені користувача', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('усі п’ять способів знаходять поле й дозволяють ввести значення', async ({
    page,
  }) => {
    const locators = {
      role: page.getByRole('textbox', { name: 'Username' }),
      placeholder: page.getByPlaceholder('Username'),
      testId: page.getByTestId('username'),
      css: page.locator('#user-name'),
      xpath: page.locator('xpath=//form/div[1]/input'),
    };

    for (const [name, locator] of Object.entries(locators)) {
      await expect(locator, `локатор «${name}»`).toHaveCount(1);
      await locator.fill(`user_${name}`);
      await expect(locator, `локатор «${name}»`).toHaveValue(`user_${name}`);
    }
  });
});
