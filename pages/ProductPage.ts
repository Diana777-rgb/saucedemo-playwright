import { expect, type Locator, type Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly backButton: Locator;
  readonly card: Locator;
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Кнопка "Back to products" есть только на странице товара, по ней видно, что переход завершён.
    this.backButton = page.getByTestId('back-to-products');
    // Все локаторы ищутся внутри карточки товара, а не по всей странице.
    this.card = page.getByTestId('inventory-container').getByTestId('inventory-item');
    this.name = this.card.getByTestId('inventory-item-name');
    this.description = this.card.getByTestId('inventory-item-desc');
    this.price = this.card.getByTestId('inventory-item-price');
    this.addToCartButton = this.card.getByTestId('add-to-cart');
  }

  /**
   * Ждёт, пока откроется страница товара. Сразу после клика по товару в DOM ещё может
   * оставаться список каталога (6 карточек): тогда локаторы ловят все 6 и падают в strict mode.
   */
  async waitForLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
    await expect(this.backButton).toBeVisible();
    await expect(this.card).toHaveCount(1);
  }
}
