import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test.describe('Оформлення замовлення', () => {
  test(
    'оформлення замовлення завершується подякою',
    { tag: '@smoke' },
    async ({ inventoryPage, cartPage, checkoutPage }) => {
      await test.step('Додати товар до кошика', async () => {
        await inventoryPage.product('Sauce Labs Bike Light').addToCart();
      });

      await test.step('Перейти до оформлення', async () => {
        await inventoryPage.header.openCart();
        await cartPage.checkout();
      });

      await test.step('Заповнити дані й підтвердити', async () => {
        await checkoutPage.fillCustomer(makeCustomer());
        await checkoutPage.finish();
      });

      await test.step('Перевірити повідомлення з подякою', async () => {
        await expect(checkoutPage.completeHeader).toHaveText(
          'Thank you for your order!',
        );
      });
    },
  );

  test('порожнє прізвище блокує оформлення', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    // Фабрика задає лише поле, яке перевіряється
    await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));

    await expect(checkoutPage.error).toContainText(/Last Name is required/);
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test(
    'кошик містить доданий товар',
    { tag: '@smoke' },
    async ({ inventoryPage, cartPage }) => {
      await inventoryPage.product('Sauce Labs Backpack').addToCart();
      await inventoryPage.header.openCart();

      await expect(cartPage.items).toHaveCount(1);
      await expect(cartPage.itemNames).toHaveText('Sauce Labs Backpack');
    },
  );
});
