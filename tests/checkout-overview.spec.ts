import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';
import { calculateOrderTotals } from '../src/order-totals';

// Частина 2.1: прийняті після аудиту тести огляду замовлення (checkout-step-two)
test.describe('Огляд замовлення (Checkout Overview)', () => {
  test('відображає коректні Item total, Tax (8%) і Total для двох товарів', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(checkoutPage.overviewItems).toHaveCount(2);

    const expected = calculateOrderTotals([29.99, 9.99]);
    await expect(checkoutPage.subtotalLabel).toHaveText(
      `Item total: $${expected.itemTotal.toFixed(2)}`,
    );
    await expect(checkoutPage.taxLabel).toHaveText(
      `Tax: $${expected.tax.toFixed(2)}`,
    );
    await expect(checkoutPage.totalLabel).toHaveText(
      `Total: $${expected.total.toFixed(2)}`,
    );
  });

  test('кнопка Cancel на огляді повертає до каталогу зі збереженням кошика', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Bolt T-Shirt').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());
    await expect(page).toHaveURL(/checkout-step-two/);

    await checkoutPage.cancel();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });
});
