# Лабораторна робота № 8 — Page Object Model, фікстури та тестові дані

Рефакторинг набору тестів із лабораторної № 6 для Swag Labs ([saucedemo.com](https://www.saucedemo.com)): сторінкові та компонентні об’єкти, фікстури, збережений стан автентифікації, фабрика тестових даних із Faker. Варіант 1: сторінка деталей товару — компонент із назвою, ціною, описом і кнопкою; тест відповідності даних картки й деталей.

## Запуск

Потрібен Node.js 20 або новіший.

```sh
npm ci
npx playwright install chromium firefox
npm test                 # усі тести (проєкт setup запускається автоматично)
npm run test:variant     # індивідуальне завдання
npm run test:stress      # --workers=4 --repeat-each=5
npm run measure          # кількість місць із локаторами
npm run report
npm run typecheck
npm run format:check
```

## Структура

```text
tests/
├── pages/        login, inventory, cart, checkout, product-details
├── components/   header, product-card, product-details
├── fixtures/     index.ts - фікстури сторінок і автоматичний seed Faker
├── data/         factories.ts (покупець), users.ts (користувачі, назви товарів)
├── support/      sorting.ts - допоміжна перевірка впорядкованості
├── auth.setup.ts вхід один раз і збереження стану в .auth/
└── *.spec.ts     тести (без локаторів)
```

Файл стану `.auth/` містить сесійні дані й виключений з Git.

## Звіт

Україномовний DOCX, матеріал доповіді та знімки екрана зберігаються локально у `report/` і навмисно виключені з Git.
