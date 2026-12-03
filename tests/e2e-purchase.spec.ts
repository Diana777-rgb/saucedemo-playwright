import { test, expect } from '../fixtures/pages.fixture';
import { customer, standardUser } from '../test-data/users';
import { products } from '../test-data/products';

const orderedProducts = [products.backpack, products.bikeLight];

test.describe('E2E', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(standardUser);
  });

  test('11. Полное оформление заказа', async ({
    page,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await test.step('Добавить товары в корзину', async () => {
      await inventoryPage.addToCart(...orderedProducts.map((p) => p.name));
      await expect(inventoryPage.cartBadge).toHaveText(String(orderedProducts.length));
    });

    await test.step('Открыть корзину и перейти к оформлению', async () => {
      await inventoryPage.openCart();
      await expect(cartPage.itemNames).toHaveText(orderedProducts.map((p) => p.name));
      await cartPage.checkout();
    });

    await test.step('Заполнить данные покупателя', async () => {
      await checkoutInfoPage.fillAndContinue(customer);
      await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
      await expect(checkoutOverviewPage.itemNames).toHaveText(orderedProducts.map((p) => p.name));
    });

    await test.step('Завершить заказ', async () => {
      await checkoutOverviewPage.finish();
      await expect(page).toHaveURL(/\/checkout-complete\.html$/);
      await expect(checkoutCompletePage.title).toHaveText('Checkout: Complete!');
      await expect(checkoutCompletePage.header).toHaveText('Thank you for your order!');
      await expect(inventoryPage.cartBadge).toBeHidden();
    });
  });
});
