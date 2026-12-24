
import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly cartBadge: Locator;
  readonly cartItems: Locator;
  readonly productNames: Locator;
  readonly shoppingCartLink: Locator;

  constructor(private readonly page: Page) {
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.cartItems = page.locator(".cart_item");
    this.productNames = page.locator(".inventory_item_name");
    this.shoppingCartLink = page.locator(".shopping_cart_link");
  }

  async addProduct(productId: string): Promise<void> {
    await this.page
      .locator(`[data-test="add-to-cart-${productId}"]`)
      .click();
  }

  async openCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }
}
