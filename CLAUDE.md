# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## О проекте

Учебный проект по автоматизации тестирования: автотесты сценариев happy path для сайта https://www.saucedemo.com.

- Стек: Playwright + TypeScript (`@playwright/test`), только браузер Chromium (локально и в CI).
- CI: GitHub Actions, запуск при push в `main` и вручную (`workflow_dispatch`).
- Репозиторий на GitHub: `saucedemo-playwright` (публичный). Корень проекта — корень репозитория.

## Объём тестов

Только позитивные сценарии (happy path): основной путь пользователя от входа до оформления заказа. Негативные и граничные случаи пока не входят в объём проекта.

Сайт показывает тестовые учётные данные прямо на странице входа (например, `standard_user` / `secret_sauce`). Сайт сам пишет ошибки в консоль браузера, поэтому проверять «консоль без ошибок» нельзя.

## Структура

- `pages/`: Page Object Model, по классу на страницу (Login, Inventory, Product, Cart, CheckoutInfo, CheckoutOverview, CheckoutComplete).
- `fixtures/pages.fixture.ts`: `test.extend`, который отдаёт экземпляры page objects. Тесты импортируют `test` и `expect` отсюда, а не из `@playwright/test`.
- `test-data/`: пользователи, данные покупателя, названия и цены товаров.
- `utils/price.ts`: `toCents()` переводит строку вида `"$29.99"` в центы. Суммы сравниваются в центах, чтобы не было ошибок округления.
- `tests/*.spec.ts`: тесты, в названии каждого номер сценария из плана (1–13).

## Соглашения

- Локаторы строятся через `page.getByTestId(...)`: в конфиге `testIdAttribute: 'data-test'`, и у всех элементов сайта есть атрибуты `data-test`.
- Логин выполняется в `test.beforeEach` через фикстуру `loginPage`. Setup-проекта и `storageState` нет, это сделано намеренно.
- Tax и Total не хардкодятся: тест проверяет, что Item total равен сумме цен, а Total равен Item total + Tax.

## Команды

```bash
npm ci                                   # установка зависимостей
npx playwright install --with-deps chromium # установка браузера
npm run typecheck                        # проверка типов (tsc --noEmit)
npx playwright test                      # запуск всех тестов
npx playwright test tests/<file>.spec.ts # запуск одного файла
npx playwright test -g "<название теста>" # запуск теста по имени
npx playwright test --headed             # запуск с видимым браузером
npx playwright show-report               # открыть HTML-отчёт
```

## CI

`.github/workflows/playwright.yml` устанавливает зависимости и Chromium, выполняет проверку типов и `npx playwright test`, затем сохраняет `playwright-report/` как артефакт (30 дней). В CI включено `retries: 2`.
