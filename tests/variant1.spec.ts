import { test, expect, type Locator } from '@playwright/test';
import { login } from './helpers';

// Варіант 1: сортування за спаданням ціни та за назвою від Z до A

/** Перетворює тексти цін виду «$29.99» на числа. */
async function readPrices(prices: Locator): Promise<number[]> {
  const texts = await prices.allTextContents();
  return texts.map((text) => Number(text.replace('$', '')));
}

test.describe('Варіант 1: сортування каталогу', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('сортування за спаданням ціни (hilo) впорядковує список', async ({
    page,
  }) => {
    const sort = page.getByTestId('product-sort-container');
    const prices = page.getByTestId('inventory-item-price');

    await sort.selectOption('hilo');
    await expect(sort).toHaveValue('hilo');

    // Очікувальна перевірка: expect.poll повторює обчислення до виконання умови
    await expect
      .poll(
        async () => {
          const values = await readPrices(prices);
          return values.every((value, i) => i === 0 || values[i - 1] >= value);
        },
        { message: 'ціни мають бути впорядковані за спаданням' },
      )
      .toBe(true);

    // Крайні значення підтверджують, що список справді перебудовано
    await expect(prices.first()).toHaveText('$49.99');
    await expect(prices.last()).toHaveText('$7.99');
  });

  test('сортування за назвою від Z до A: перший і останній елементи', async ({
    page,
  }) => {
    const names = page.getByTestId('inventory-item-name');

    await page.getByTestId('product-sort-container').selectOption('za');

    await expect(names.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await expect(names.last()).toHaveText('Sauce Labs Backpack');
    await expect(names).toHaveCount(6);
  });
});
