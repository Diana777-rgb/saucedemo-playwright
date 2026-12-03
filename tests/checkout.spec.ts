import { test, expect } from '../fixtures/pages.fixture';
import { customer, standardUser } from '../test-data/users';
import { products } from '../test-data/products';

const orderedProducts = [products.backpack, products.bikeLight];

test.describe('Оформление заказа', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.addToCart(...orderedProducts.map((p) => p.name));
    await inventoryPage.openCart();
  });

  test('9. Ввод данных покупателя', async ({ page, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInfoPage.title).toHaveText('Checkout: Your Information');

    await checkoutInfoPage.fillAndContinue(customer);

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.title).toHaveText('Checkout: Overview');
  });

  test('10. Проверка итогов заказа', async ({ cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await cartPage.checkout();
    await checkoutInfoPage.fillAndContinue(customer);

    await expect(checkoutOverviewPage.itemNames).toHaveText(orderedProducts.map((p) => p.name));
    await expect(checkoutOverviewPage.paymentInfo).toBeVisible();
    await expect(checkoutOverviewPage.shippingInfo).toBeVisible();

    const prices = await checkoutOverviewPage.itemPricesInCents();
    const { subtotal, tax, total } = await checkoutOverviewPage.summaryInCents();

    const sumOfPrices = prices.reduce((sum, price) => sum + price, 0);
    expect(subtotal, 'Item total = сумма цен товаров').toBe(sumOfPrices);
    expect(tax, 'Tax больше нуля').toBeGreaterThan(0);
    expect(total, 'Total = Item total + Tax').toBe(subtotal + tax);
  });

  test('12. Возврат на главную после заказа', async ({
    page,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    inventoryPage,
  }) => {
    await cartPage.checkout();
    await checkoutInfoPage.fillAndContinue(customer);
    await checkoutOverviewPage.finish();

    await checkoutCompletePage.backHome();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});
