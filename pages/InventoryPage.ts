import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addItemToCart(itemName: string) {
    const itemButton = this.page.locator(`[data-test="add-to-cart-${itemName.replace(/\s+/g, '-').toLowerCase()}"]`);
    await itemButton.click();
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async getItemPrice(itemName: string) {
    const priceLocator = this.page.locator(`.inventory_item:has-text("${itemName}") .inventory_item_price`);
    return await priceLocator.textContent();
  }
}