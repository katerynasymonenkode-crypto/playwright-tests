import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async getCartItems() {
    return await this.page.locator('.cart_item').allTextContents();
  }

  async removeItem(itemName: string) {
    const removeButton = this.page.locator(`[data-test="remove-${itemName.replace(/\s+/g, '-').toLowerCase()}"]`);
    await removeButton.click();
  }

  async checkout() {
    await this.page.click('[data-test="checkout"]');
  }

  async getTotalPrice() {
    const total = this.page.locator('.summary_total_label');
    return await total.textContent();
  }
}