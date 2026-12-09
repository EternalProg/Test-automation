import { test, expect } from './fixtures';
import { isSorted } from './support/sorting';

test.describe('Каталог товарів', () => {
  test('каталог містить шість товарів', async ({ inventoryPage }) => {
    await expect(inventoryPage.cards).toHaveCount(7);
  });

  test('сортування за зростанням ціни впорядковує список', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('lohi');

    await expect
      .poll(async () => isSorted(await inventoryPage.prices(), 'asc'))
      .toBe(true);
  });

  test('сортування за спаданням ціни (hilo) впорядковує список', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('hilo');

    await expect
      .poll(async () => isSorted(await inventoryPage.prices(), 'desc'))
      .toBe(true);
    await expect(inventoryPage.productPrices.first()).toHaveText('$49.99');
    await expect(inventoryPage.productPrices.last()).toHaveText('$7.99');
  });

  test('сортування за назвою від Z до A: перший і останній елементи', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('za');

    await expect(inventoryPage.productNames.first()).toHaveText(
      'Test.allTheThings() T-Shirt (Red)',
    );
    await expect(inventoryPage.productNames.last()).toHaveText(
      'Sauce Labs Backpack',
    );
  });

  test(
    'додавання товару оновлює лічильник кошика',
    { tag: '@smoke' },
    async ({ inventoryPage }) => {
      await expect(inventoryPage.header.cartBadge).toHaveCount(0);

      await inventoryPage.product('Sauce Labs Backpack').addToCart();

      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    },
  );

  test('видалення товару очищає лічильник', async ({ inventoryPage }) => {
    const bikeLight = inventoryPage.product('Sauce Labs Bike Light');

    await bikeLight.addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');

    await bikeLight.remove();
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
  });
});
