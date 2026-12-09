# Лабораторна робота № 9 — Контейнеризація та CI/CD

Контейнеризація набору наскрізних тестів Swag Labs ([saucedemo.com](https://www.saucedemo.com)) із лабораторної роботи № 8 у середовищі Docker, трирівневий конвеєр GitHub Actions із шардуванням на чотири частини та об’єднаним HTML-звітом, інтеграція Allure з іменованими кроками `test.step`, а також Варіант 1 — нічний кросбраузерний прогін за розкладом (`cron`) у трьох браузерах (`chromium`, `firefox`, `webkit`) із можливістю ручного запуску через `workflow_dispatch`.

## Локальний запуск

Потрібен Node.js 20 або новіший (для звіту Allure — встановлена JRE/JDK).

```sh
npm ci
npx playwright install chromium firefox
npm test                 # повний набір (45 тестів)
npm run test:smoke       # лише димовий набір (@smoke)
npm run test:non-smoke   # регресійний набір без @smoke
npm run lint             # перевірка форматування
npm run typecheck        # перевірка типів TypeScript
npm run allure:generate  # побудова звіту Allure у allure-report/
npm run allure:open      # перегляд звіту Allure
```

## Запуск у контейнері Docker

Версія образу (`v1.65.1-noble`) точно відповідає версії `@playwright/test` (`1.65.1`) у `package.json`:

```sh
docker build -t shop-tests .
docker run --rm \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/test-results:/app/test-results" \
  shop-tests
```

## Конвеєри GitHub Actions

- `.github/workflows/tests.yml` — основний конвеєр на `pull_request` і `push` до `main`:
  1. `quick` — `npm run lint` та `npx tsc --noEmit`;
  2. `smoke` — димовий набір (`--grep @smoke`) у контейнері Playwright;
  3. `regression` — повний набір, розбитий на 4 шарди (`--shard=N/4 --reporter=blob`, `fail-fast: false`);
  4. `report` (`if: always()`) — злиття `blob-*` у єдиний артефакт `full-report`.
- `.github/workflows/nightly.yml` (Варіант 1) — щонічний запуск (`0 2 * * *` UTC) та ручний запуск (`workflow_dispatch`) через матрицю з трьох браузерів (`chromium`, `firefox`, `webkit`) за конфігурацією `playwright.nightly.config.ts` зі зведенням результатів у `nightly-full-report`.

## Звіт

Звіт у форматі DOCX, матеріали доповіді та знімки екрана зберігаються локально в каталозі `report/` і виключені з Git.
