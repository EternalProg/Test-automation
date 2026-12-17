# Індивідуальний проєкт автоматизації тестування — Swag Labs (Лаб 10)

Комплексний фреймворк автоматизації тестування для навчального вебмагазину Swag Labs ([saucedemo.com](https://www.saucedemo.com)), що поєднує три рівні піраміди тестування (модульні тести Vitest, HTTP/API-перевірки Playwright Request API, UI-тести за патерном Page Object Model + компоненти + візуальна регресія `@visual`), контейнеризацію в Docker, трирівневий конвеєр GitHub Actions із шардуванням та задокументоване застосування засобів ШІ з аудитом.

## Піраміда тестування та обсяг покриття

- **Модульні тести (Vitest — 24 сценарії):** `tests/unit/discount.test.ts` (16 тестів розрахунку знижки) та `tests/unit/order-totals.test.ts` (8 тестів розрахунку `Item total`, податку 8% і `Total`). Усі тести перевірено ручними мутаціями.
- **API / HTTP-контракт (Playwright `request` — 4 сценарії):** `tests/api/storefront.api.spec.ts` — швидкі перевірки статусів, заголовків, `manifest.json`, `HEAD` та статичних ресурсів без запуску браузера.
- **UI та візуальна регресія (Playwright POM — 45 унікальних сценаріїв у Chromium і Firefox):** вхід (`login.spec.ts`), каталог і сортування (`inventory.spec.ts`), кошик (`cart.spec.ts`), деталі товару (`product-details.spec.ts`), оформлення замовлення (`checkout.spec.ts`, `checkout-overview.spec.ts`), 15 межових прізвищ (`checkout-last-name.spec.ts`), фабрика Faker (`data.spec.ts`) і 2 візуальні тести (`visual.spec.ts`, зокрема з маскуванням динамічних елементів).

## Структура проєкту

```text
src/
├── discount.ts              чиста функція розрахунку знижки
└── order-totals.ts          чиста функція розрахунку підсумків замовлення (8% податку)
tests/
├── unit/                    модульні тести Vitest
├── api/                     API/HTTP-перевірки через Playwright request
├── pages/                   сторінкові об’єкти (Login, Inventory, Cart, Checkout, ProductDetails)
├── components/              компонентні об’єкти (Header, ProductCard, ProductDetails)
├── fixtures/index.ts        фікстури сторінок та автоматичний seed Faker
├── data/                    factories.ts, users.ts, tricky-last-names.json
├── support/sorting.ts       допоміжна перевірка впорядкованості
├── auth.setup.ts            збереження стану сесії (.auth/standard.json)
├── seed.spec.ts             початковий сценарій для агентів Playwright
├── visual.spec.ts           візуальні тести @visual (+ еталони tests/visual.spec.ts-snapshots/)
└── *.spec.ts                UI-специфікації (0 локаторів у тестах)
specs/
└── cart-plan.md             план тестування сторінки кошика від агента-планувальника
.github/
├── agents/                  визначення агентів Playwright (planner, generator, healer)
└── workflows/               tests.yml (PR/main) та nightly.yml (кросбраузерний Варіант 1)
```

## Локальний запуск

```sh
npm ci
npx playwright install chromium firefox
npm run test:unit        # 24 модульні тести Vitest
npm run test:api         # 4 API-перевірки
npm test                 # усі тести Playwright (Chromium + Firefox)
npm run test:smoke       # лише димовий набір (@smoke)
npm run test:visual      # візуальні тести (@visual)
npm run test:stress      # перевірка ізоляції (--workers=4 --repeat-each=5)
npm run measure          # перевірка відсутності локаторів у *.spec.ts
npm run lint             # перевірка форматування Prettier
npm run typecheck        # перевірка типів TypeScript
npm run allure:generate  # генерація звіту Allure
```

## Запуск у контейнері Docker

Базовий образ `mcr.microsoft.com/playwright:v1.65.1-noble` точно відповідає версії `@playwright/test` (`1.65.1`). Еталони `@visual` згенеровано всередині цього образу.

```sh
docker build -t shop-tests .
docker run --rm \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/test-results:/app/test-results" \
  shop-tests
```

## Конвеєр GitHub Actions

- **`.github/workflows/tests.yml`** (`pull_request` та `push` у `main`):
  1. `quick` — `npm run lint`, `npx tsc --noEmit`, `npm run test:unit`;
  2. `smoke` — критичні сценарії `--grep @smoke` у контейнері `v1.65.1-noble`;
  3. `regression` — повний набір (API + UI + `@visual`) у 4 паралельних шардах (`fail-fast: false`, `--reporter=blob`);
  4. `report` (`if: always()`) — об’єднання `blob-*` у єдиний HTML-артефакт `full-report`.
- **`.github/workflows/nightly.yml`** (`cron: '0 2 * * *'` та `workflow_dispatch`): кросбраузерний прогін у Chromium, Firefox та WebKit.
