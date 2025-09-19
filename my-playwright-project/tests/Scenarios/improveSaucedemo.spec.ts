import { test, expect } from '@playwright/test';

test('Complete purchase flow on saucedemo.com', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page).toHaveTitle(/Swag Labs/);

  // Sort products low to high
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // Add lowest priced item to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();

  // Go to cart and checkout
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart/);
  await page.locator('[data-test="checkout"]').click();

  // Checkout step one
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await page.locator('[data-test="firstName"]').fill('test');
  await page.locator('[data-test="lastName"]').fill('tester');
  await page.locator('[data-test="postalCode"]').fill('456');
  await page.locator('[data-test="continue"]').click();

  // Checkout step two
  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await page.locator('[data-test="finish"]').click();

  // Order complete
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(page.locator('.complete-header')).toBeVisible();
});