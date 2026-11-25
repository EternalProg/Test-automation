import { type Locator, type Page } from '@playwright/test';
import { Header } from '../components/header.component';
import { ProductDetails } from '../components/product-details.component';

export class ProductDetailsPage {
  readonly header: Header;
  readonly product: ProductDetails;
  /** Кнопка є лише на сторінці деталей: за нею тест дізнається, що сторінку відображено. */
  readonly backButton: Locator;

  constructor(page: Page) {
    this.header = new Header(page.getByTestId('primary-header'));
    this.product = new ProductDetails(page.getByTestId('inventory-item'));
    this.backButton = page.getByTestId('back-to-products');
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}
