import { type Locator, type Page } from '@playwright/test';
import { toCents } from '../utils/price';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly title: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.paymentInfo = page.getByTestId('payment-info-label');
    this.shippingInfo = page.getByTestId('shipping-info-label');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
  }

  /** Цены всех товаров в заказе, в центах. */
  async itemPricesInCents(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map(toCents);
  }

  /** Item total, Tax и Total со страницы, в центах. */
  async summaryInCents(): Promise<{ subtotal: number; tax: number; total: number }> {
    return {
      subtotal: toCents(await this.subtotal.innerText()),
      tax: toCents(await this.tax.innerText()),
      total: toCents(await this.total.innerText()),
    };
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
