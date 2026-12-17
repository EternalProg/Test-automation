import { test, expect } from './fixtures';

// Прийняті після аудиту й переписані під Page Object Model сценарії сторінки кошика з плану specs/cart-plan.md
test.describe('Сторінка кошика', () => {
  test('порожній кошик не містить товарів і бейджа', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    await inventoryPage.header.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('видалення товарів із кошика оновлює список і лічильник', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    await inventoryPage.header.openCart();

    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.header.cartBadge).toHaveText('2');

    await cartPage.removeItem('Sauce Labs Backpack');
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText('Sauce Labs Bike Light');
    await expect(cartPage.header.cartBadge).toHaveText('1');

    await cartPage.removeItem('Sauce Labs Bike Light');
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.header.cartBadge).toHaveCount(0);
  });

  test('кнопка Continue Shopping повертає до каталогу зі збереженням кошика', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('вміст кошика зберігається після перезавантаження сторінки', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
    await page.reload();

    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.header.cartBadge).toHaveText('2');
  });
});
