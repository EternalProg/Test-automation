export interface OrderTotals {
  itemTotal: number;
  tax: number;
  total: number;
}

const roundCents = (value: number): number => Math.round(value * 100) / 100;

/**
 * Обчислює підсумок замовлення Swag Labs (сума товарів, податок 8%, фінальна сума).
 */
export function calculateOrderTotals(
  prices: number[],
  taxRate = 0.08,
): OrderTotals {
  if (taxRate < 0) throw new Error('INVALID_TAX_RATE');
  if (prices.some((price) => price < 0)) throw new Error('INVALID_PRICE');

  const itemTotal = roundCents(prices.reduce((sum, price) => sum + price, 0));
  const tax = roundCents(itemTotal * taxRate);
  const total = roundCents(itemTotal + tax);

  return { itemTotal, tax, total };
}
