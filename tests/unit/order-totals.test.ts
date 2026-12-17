import { describe, expect, it } from 'vitest';
import { calculateOrderTotals } from '../../src/order-totals';

// Частина 2.1: згенеровано за технікою Запиту В (таблиця тест-кейсів → код) та перевірено 4 мутаціями
describe('calculateOrderTotals', () => {
  it.each<{
    id: string;
    prices: number[];
    taxRate?: number;
    expected: { itemTotal: number; tax: number; total: number };
  }>([
    {
      id: 'OT-01 (порожній кошик)',
      prices: [],
      expected: { itemTotal: 0, tax: 0, total: 0 },
    },
    {
      id: 'OT-02 (один товар: Backpack $29.99)',
      prices: [29.99],
      expected: { itemTotal: 29.99, tax: 2.4, total: 32.39 },
    },
    {
      id: 'OT-03 (два товари: Backpack + Bike Light)',
      prices: [29.99, 9.99],
      expected: { itemTotal: 39.98, tax: 3.2, total: 43.18 },
    },
    {
      id: 'OT-04 (три товари з округленням копійок)',
      prices: [15.99, 7.99, 49.99],
      expected: { itemTotal: 73.97, tax: 5.92, total: 79.89 },
    },
    {
      id: 'OT-05 (нульова ставка податку)',
      prices: [29.99],
      taxRate: 0,
      expected: { itemTotal: 29.99, tax: 0, total: 29.99 },
    },
    {
      id: 'OT-06 (підвищена ставка податку 10%)',
      prices: [100],
      taxRate: 0.1,
      expected: { itemTotal: 100, tax: 10, total: 110 },
    },
  ])('$id', ({ prices, taxRate, expected }) => {
    expect(calculateOrderTotals(prices, taxRate)).toEqual(expected);
  });

  it('OT-07: від’ємна ціна товару кидає INVALID_PRICE', () => {
    expect(() => calculateOrderTotals([29.99, -0.01])).toThrow('INVALID_PRICE');
  });

  it('OT-08: від’ємна ставка податку кидає INVALID_TAX_RATE', () => {
    expect(() => calculateOrderTotals([29.99], -0.01)).toThrow(
      'INVALID_TAX_RATE',
    );
  });
});
