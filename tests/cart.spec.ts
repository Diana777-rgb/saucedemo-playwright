import { test, expect } from '../fixtures/pages.fixture';
import { standardUser } from '../test-data/users';
import { products } from '../test-data/products';

const { backpack, bikeLight } = products;

test.describe('Корзина', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(standardUser);
  });

  test('5. Добавление товаров в корзину', async ({ inventoryPage }) => {
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.addToCart(backpack.name, bikeLight.name);

    await expect(inventoryPage.removeButton(backpack.name)).toBeVisible();
    await expect(inventoryPage.removeButton(bikeLight.name)).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('6. Удаление товара из корзины', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(backpack.name, bikeLight.name);
    await inventoryPage.openCart();

    await cartPage.remove(backpack.name);

    await expect(cartPage.item(backpack.name)).toHaveCount(0);
    await expect(cartPage.items).toHaveCount(1);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('7. Просмотр корзины', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(backpack.name, bikeLight.name);
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(2);
    for (const product of [backpack, bikeLight]) {
      await expect(cartPage.quantity(product.name)).toHaveText('1');
      await expect(cartPage.price(product.name)).toHaveText(product.price);
    }
  });

  test('8. Продолжить покупки', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(backpack.name, bikeLight.name);
    await inventoryPage.openCart();

    await cartPage.continueShoppingButton.click();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await expect(inventoryPage.removeButton(backpack.name)).toBeVisible();
    await expect(inventoryPage.removeButton(bikeLight.name)).toBeVisible();
  });
});
