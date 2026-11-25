import { faker } from '@faker-js/faker';
import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

// Перевірка фабрики не потребує браузера
test.describe('Фабрика тестових даних', () => {
  test('однаковий seed дає однакового покупця', () => {
    faker.seed(42);
    const first = makeCustomer();
    faker.seed(42);
    const second = makeCustomer();

    expect(second).toEqual(first);
  });

  test('перевизначення змінює лише вказане поле', () => {
    faker.seed(42);
    const base = makeCustomer();
    faker.seed(42);
    const changed = makeCustomer({ lastName: '' });

    expect(changed).toEqual({ ...base, lastName: '' });
  });
});
