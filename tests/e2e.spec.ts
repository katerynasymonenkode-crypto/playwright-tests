import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('End-to-End Test: Login to Checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Login
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);

  // Add item to cart
  await inventoryPage.addItemToCart('Sauce Labs Backpack');
  await inventoryPage.goToCart();

  // Verify cart
  const cartItems = await cartPage.getCartItems();
  expect(cartItems.length).toBe(1);

  // Checkout
  await cartPage.checkout();
  await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
  await checkoutPage.finishCheckout();

  // Verify completion
  const confirmation = await checkoutPage.getConfirmationMessage();
  expect(confirmation).toBe('Thank you for your order!');
});