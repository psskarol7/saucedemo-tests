import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly backpackAddToCart: Locator;
  readonly fleeceJacketAddToCart: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backpackAddToCart = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.fleeceJacketAddToCart = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addBackpackToCart() {
    await this.backpackAddToCart.click();
  }

  async addFleeceJacketToCart() {
    await this.fleeceJacketAddToCart.click();
  }

  async getCartBadgeCount() {
    return await this.cartBadge.innerText();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
