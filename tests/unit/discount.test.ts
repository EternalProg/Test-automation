import { describe, expect, it } from 'vitest';
import { calcDiscountRate, type Tier } from '../../src/discount';

// Згенеровано за технікою Запиту В (таблиця тест-кейсів → код) та перевірено ручними мутаціями
describe('calcDiscountRate', () => {
  describe('тарифні ставки з promo за замовчуванням', () => {
    it.each<{ id: string; tier: Tier; subtotal: number; expected: number }>([
      { id: 'TC-01', tier: 'basic', subtotal: 1000, expected: 0 },
      { id: 'TC-02', tier: 'silver', subtotal: 1000, expected: 0.05 },
      { id: 'TC-03', tier: 'gold', subtotal: 1000, expected: 0.1 },
    ])(
      '$id: tier=$tier, subtotal=$subtotal -> $expected',
      ({ tier, subtotal, expected }) => {
        expect(calcDiscountRate(tier, subtotal)).toBeCloseTo(expected, 10);
      },
    );
  });

  describe('межі subtotal (0, 1999, 2000, 2001) та комбінація з promo', () => {
    it.each<{
      id: string;
      tier: Tier;
      subtotal: number;
      promo: number;
      expected: number;
    }>([
      { id: 'TC-04', tier: 'basic', subtotal: 0, promo: 0, expected: 0 },
      { id: 'TC-05', tier: 'basic', subtotal: 1999, promo: 0, expected: 0 },
      { id: 'TC-06', tier: 'basic', subtotal: 2000, promo: 0, expected: 0.05 },
      { id: 'TC-07', tier: 'basic', subtotal: 2001, promo: 0, expected: 0.05 },
      {
        id: 'TC-08',
        tier: 'silver',
        subtotal: 2000,
        promo: 0.05,
        expected: 0.15,
      },
    ])(
      '$id: tier=$tier, subtotal=$subtotal, promo=$promo -> $expected',
      ({ tier, subtotal, promo, expected }) => {
        expect(calcDiscountRate(tier, subtotal, promo)).toBeCloseTo(
          expected,
          10,
        );
      },
    );
  });

  describe('верхня межа знижки (0.24, 0.25, 0.30)', () => {
    it.each<{
      id: string;
      tier: Tier;
      subtotal: number;
      promo: number;
      expected: number;
    }>([
      {
        id: 'TC-09',
        tier: 'basic',
        subtotal: 1000,
        promo: 0.24,
        expected: 0.24,
      },
      {
        id: 'TC-10',
        tier: 'gold',
        subtotal: 2001,
        promo: 0.09,
        expected: 0.24,
      },
      {
        id: 'TC-11',
        tier: 'basic',
        subtotal: 1000,
        promo: 0.25,
        expected: 0.25,
      },
      { id: 'TC-12', tier: 'gold', subtotal: 2001, promo: 0.1, expected: 0.25 },
      {
        id: 'TC-13',
        tier: 'basic',
        subtotal: 1000,
        promo: 0.3,
        expected: 0.25,
      },
      {
        id: 'TC-14',
        tier: 'gold',
        subtotal: 2001,
        promo: 0.15,
        expected: 0.25,
      },
    ])(
      '$id: tier=$tier, subtotal=$subtotal, promo=$promo -> $expected',
      ({ tier, subtotal, promo, expected }) => {
        expect(calcDiscountRate(tier, subtotal, promo)).toBeCloseTo(
          expected,
          10,
        );
      },
    );
  });

  describe('невалідний від’ємний promo', () => {
    it.each<{ id: string; tier: Tier; subtotal: number; promo: number }>([
      { id: 'TC-15', tier: 'basic', subtotal: 1000, promo: -0.01 },
      { id: 'TC-16', tier: 'gold', subtotal: 3000, promo: -0.1 },
    ])(
      '$id: tier=$tier, subtotal=$subtotal, promo=$promo -> виняток INVALID_PROMO',
      ({ tier, subtotal, promo }) => {
        expect(() => calcDiscountRate(tier, subtotal, promo)).toThrowError(
          'INVALID_PROMO',
        );
      },
    );
  });
});
