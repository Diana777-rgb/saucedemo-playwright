import { test, expect } from '../fixtures/pages.fixture';
import { standardUser } from '../test-data/users';

test.describe('Авторизация', () => {
  test('1. Вход в систему под standard_user', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(standardUser);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test.describe('Залогиненный пользователь', () => {
    test.beforeEach(async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.login(standardUser);
    });

    test('13. Выход из системы', async ({ page, loginPage, inventoryPage }) => {
      await inventoryPage.logout();

      await expect(page).toHaveURL('/');
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    });
  });
});
