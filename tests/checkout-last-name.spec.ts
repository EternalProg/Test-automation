import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';
import names from './data/tricky-last-names.json' with { type: 'json' };

// Крок 3: параметризована перевірка межових значень прізвища зі збереженого JSON-файлу
test.describe('Межові значення прізвища при оформленні', () => {
  for (const { value, reason } of names) {
    test(`прізвище: ${reason}`, async ({
      page,
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      await inventoryPage.product('Sauce Labs Backpack').addToCart();
      await inventoryPage.header.openCart();
      await cartPage.checkout();
      await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

      if (value === '') {
        await expect(checkoutPage.error).toContainText(/Last Name is required/);
        await expect(page).toHaveURL(/checkout-step-one/);
      } else {
        // Форма Swag Labs приймає будь-який непорожній рядок і переходить до огляду замовлення
        await expect(page).toHaveURL(/checkout-step-two/);
      }
    });
  }
});
