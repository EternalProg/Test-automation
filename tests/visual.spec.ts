import { test, expect } from './fixtures';

test.describe('Візуальна регресія', () => {
  test(
    'сторінка каталогу',
    { tag: '@visual' },
    async ({ inventoryPage, page }) => {
      await expect(inventoryPage.cards).toHaveCount(6);
      await expect(page).toHaveScreenshot('inventory.png', {
        fullPage: true,
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
      });
    },
  );

  // Частина 2.1: візуальний тест із маскуванням динамічних елементів (бейдж кошика та ціна)
  test(
    'сторінка деталей товару з маскуванням динамічних елементів',
    { tag: '@visual' },
    async ({ inventoryPage, productDetailsPage, page }) => {
      await inventoryPage.product('Sauce Labs Backpack').openDetails();
      await expect(page).toHaveURL(/inventory-item\.html/);
      await expect(productDetailsPage.backButton).toBeVisible();
      await productDetailsPage.product.addToCart();
      await expect(productDetailsPage.header.cartBadge).toHaveText('1');

      await expect(page).toHaveScreenshot('product-details-masked.png', {
        fullPage: true,
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
        mask: [
          productDetailsPage.header.cartBadge,
          productDetailsPage.product.price,
        ],
      });
    },
  );
});
