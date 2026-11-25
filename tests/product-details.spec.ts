import { test, expect } from './fixtures';
import { PRODUCT_NAMES } from './data/users';

// Варіант 1: сторінка деталей товару - компонент із назвою, ціною, описом і кнопкою;
// тест відповідності даних картки в каталозі та на сторінці деталей.

test.describe('Варіант 1: деталі товару', () => {
  for (const productName of PRODUCT_NAMES) {
    test(`дані картки збігаються з деталями: ${productName}`, async ({
      page,
      inventoryPage,
      productDetailsPage,
    }) => {
      const card = inventoryPage.product(productName);
      const expected = {
        name: await card.name.innerText(),
        price: await card.price.innerText(),
        description: await card.description.innerText(),
      };

      await card.openDetails();
      await expect(page).toHaveURL(/inventory-item\.html/);

      const { product } = productDetailsPage;
      await expect(product.name).toHaveText(expected.name);
      await expect(product.price).toHaveText(expected.price);
      await expect(product.description).toHaveText(expected.description);
      await expect(product.addButton).toBeVisible();
    });
  }

  test('додавання з деталей оновлює лічильник, а повернення зберігає стан кнопки', async ({
    page,
    inventoryPage,
    productDetailsPage,
  }) => {
    const productName = 'Sauce Labs Backpack';
    await inventoryPage.product(productName).openDetails();
    // Без очікування переходу кнопка «Add to cart» ще шукається на сторінці каталогу
    await expect(page).toHaveURL(/inventory-item\.html/);

    await productDetailsPage.product.addToCart();
    await expect(productDetailsPage.header.cartBadge).toHaveText('1');
    await expect(productDetailsPage.product.removeButton).toBeVisible();

    await productDetailsPage.backToProducts();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });
});
