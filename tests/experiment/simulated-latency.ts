import type { Page } from '@playwright/test';
import { USERS } from '../data';

/**
 * Затримки (мс) для десяти прогонів: детермінована імітація змінної швидкодії сервера.
 * Фіксований набір робить експеримент відтворюваним: результат не залежить від випадковості.
 */
export const LATENCIES_MS = [
  800, 2400, 1500, 3000, 600, 2100, 1200, 2800, 1700, 900,
];

/**
 * Виконує вхід, але перехід на сторінку каталогу відбувається із затримкою.
 * Натискання кнопки повертає керування одразу, а результат з'являється пізніше -
 * саме така ситуація потребує синхронізації з динамічним вмістом.
 */
export async function loginWithSimulatedLatency(
  page: Page,
  runIndex: number,
): Promise<void> {
  const delay = LATENCIES_MS[runIndex % LATENCIES_MS.length];

  await page.addInitScript((ms) => {
    const original = history.pushState.bind(history);
    history.pushState = (...args) => {
      setTimeout(() => original(...args), ms);
    };
  }, delay);

  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.standard.username);
  await page.getByPlaceholder('Password').fill(USERS.standard.password);
  await page.getByRole('button', { name: 'Login' }).click();
}
