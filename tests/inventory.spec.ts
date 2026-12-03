import { test, expect } from '../fixtures/pages.fixture';
import { standardUser } from '../test-data/users';
import { allProducts, products } from '../test-data/products';
import { toDollars } from '../utils/price';

test.describe('Каталог товаров', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(standardUser);
  });

  test('2. Просмотр каталога', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(allProducts.length);

    for (const product of allProducts) {
      const item = inventoryPage.item(product.name);
      await expect(item).toBeVisible();
      await expect(item.getByTestId('inventory-item-desc')).not.toBeEmpty();
      await expect(item.getByTestId('inventory-item-price')).toHaveText(product.price);
      await expect(inventoryPage.addToCartButton(product.name)).toBeVisible();
    }
  });

  test('3. Сортировка товаров', async ({ inventoryPage }) => {
    const names = allProducts.map((p) => p.name);

    await inventoryPage.sortBy('za');
    await expect(inventoryPage.itemNames).toHaveText([...names].sort().reverse());

    await inventoryPage.sortBy('az');
    await expect(inventoryPage.itemNames).toHaveText([...names].sort());

    await inventoryPage.sortBy('lohi');
    const lowToHigh = (await inventoryPage.itemPrices.allTextContents()).map(toDollars);
    expect(lowToHigh).toEqual([...lowToHigh].sort((a, b) => a - b));
    await expect(inventoryPage.itemNames.first()).toHaveText(products.onesie.name);
    await expect(inventoryPage.itemPrices.first()).toHaveText(products.onesie.price);

    await inventoryPage.sortBy('hilo');
    const highToLow = (await inventoryPage.itemPrices.allTextContents()).map(toDollars);
    expect(highToLow).toEqual([...highToLow].sort((a, b) => b - a));
    await expect(inventoryPage.itemNames.first()).toHaveText(products.fleeceJacket.name);
  });

  test('4. Карточка товара', async ({ page, inventoryPage, productPage }) => {
    const { name, price } = products.backpack;

    await inventoryPage.openProduct(name);

    await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
    await expect(productPage.name).toHaveText(name);
    await expect(productPage.description).not.toBeEmpty();
    await expect(productPage.price).toHaveText(price);
    await expect(productPage.addToCartButton).toBeVisible();
  });
});
