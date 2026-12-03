# saucedemo-playwright

[![Playwright Tests](https://github.com/Diana777-rgb/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/Diana777-rgb/saucedemo-playwright/actions/workflows/playwright.yml)

Учебный проект: автотесты позитивных сценариев (happy path) для [Sauce Demo](https://www.saucedemo.com) на Playwright + TypeScript. Тесты запускаются в Chromium.

## Сценарии

| # | Сценарий | Файл |
|---|---|---|
| 1 | Вход в систему под `standard_user` | `tests/auth.spec.ts` |
| 2 | Просмотр каталога | `tests/inventory.spec.ts` |
| 3 | Сортировка товаров (имя, цена) | `tests/inventory.spec.ts` |
| 4 | Карточка товара | `tests/inventory.spec.ts` |
| 5 | Добавление товаров в корзину | `tests/cart.spec.ts` |
| 6 | Удаление товара из корзины | `tests/cart.spec.ts` |
| 7 | Просмотр корзины | `tests/cart.spec.ts` |
| 8 | Продолжить покупки | `tests/cart.spec.ts` |
| 9 | Ввод данных покупателя | `tests/checkout.spec.ts` |
| 10 | Проверка итогов: Item total = сумма цен, Total = Item total + Tax | `tests/checkout.spec.ts` |
| 11 | E2E: полное оформление заказа | `tests/e2e-purchase.spec.ts` |
| 12 | Возврат на главную после заказа | `tests/checkout.spec.ts` |
| 13 | Выход из системы | `tests/auth.spec.ts` |

## Структура

```
pages/        Page Object Model
fixtures/     test.extend с page objects
test-data/    пользователи, покупатель, товары
utils/        работа с ценами (перевод в центы)
tests/        тесты
```

## Запуск

```bash
npm ci
npx playwright install --with-deps chromium
npm test                  # все тесты
npm run test:headed       # с видимым браузером
npm run typecheck         # проверка типов
npm run report            # открыть HTML-отчёт
```

## CI

GitHub Actions (`.github/workflows/playwright.yml`) запускается при push в `main` и вручную (Run workflow). HTML-отчёт сохраняется в артефакте `playwright-report`.
