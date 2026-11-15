# Лабораторна робота № 6 — Playwright: локатори та базові сценарії

Автоматизація вебінтерфейсу навчального магазину [Swag Labs](https://www.saucedemo.com) засобами Playwright і TypeScript. Варіант 1: сортування за спаданням ціни (`hilo`) та за назвою від Z до A.

## Запуск

Потрібен Node.js 20 або новіший.

```sh
npm ci
npx playwright install chromium firefox
npm test                 # усі тести в Chromium і Firefox
npm run test:variant     # лише індивідуальне завдання (варіант 1)
npm run report           # HTML-звіт останнього прогону
npm run typecheck
npm run format:check
```

## Структура

| Шлях                                | Призначення                                                             |
| ----------------------------------- | ----------------------------------------------------------------------- |
| `playwright.config.ts`              | основна конфігурація: два браузери, `testIdAttribute: data-test`        |
| `playwright.experiment.config.ts`   | конфігурація для експериментів (трасування `on`)                        |
| `tests/data.ts`, `tests/helpers.ts` | облікові дані та допоміжна функція входу                                |
| `tests/locators.spec.ts`            | п'ять способів знайти поле імені користувача                            |
| `tests/login.spec.ts`               | позитивний і негативні сценарії входу                                   |
| `tests/inventory.spec.ts`           | робота з каталогом: кількість, сортування, кошик                        |
| `tests/variant1.spec.ts`            | **індивідуальне завдання, варіант 1**                                   |
| `tests/experiment/`                 | експеримент із паузами (крок 6) і зламаний тест для трасування (крок 7) |

## Експерименти

Тести з `tests/experiment/` навмисно нестабільні, тому не входять до звичайного прогону:

```sh
npm run experiment -- pause-1000 --repeat-each=10 --workers=1
npm run experiment -- auto-wait --repeat-each=10 --workers=1
npm run experiment -- latency-pause-1000 --repeat-each=10 --workers=1
npm run experiment -- broken-count          # зламаний тест, створює trace.zip
npx playwright show-trace test-results-experiment/*/trace.zip
```

## Звіт

Україномовний DOCX, матеріал доповіді та знімки екрана зберігаються локально у `report/` і навмисно виключені з Git.
