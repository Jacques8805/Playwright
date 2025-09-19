import { test, expect } from '@playwright/test';
 
// Test: Complete purchase flow on saucedemo.com
test('test', async ({ page, request }) => {
  // Navigate to the login page
  await page.goto('https://www.saucedemo.com/');
 
  // Click and fill in the username field
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
 
  // Click and fill in the password field
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
 
  // Click the login button
  await page.locator('[data-test="login-button"]').click();
 
  //Verify page is directed to inventory
  await expect(page).toHaveURL(/inventory/);

  // Wait for and open the product sort dropdown
  await expect(page).toHaveTitle(/Swag Labs/);
  await page.locator('[data-test="product-sort-container"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="product-sort-container"]').click();
 
  // Select "Price (low to high)" option
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
 
  // Wait for and add the "Sauce Labs Onesie" to the cart
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
 
  // Wait for and go to the shopping cart
  await page.locator('[data-test="shopping-cart-link"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="shopping-cart-link"]').click();
 
  // Wait for and click the checkout button
  await expect(page).toHaveURL(/cart/);
  await page.locator('[data-test="checkout"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="checkout"]').click();

  // Fill in first name
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await page.locator('[data-test="firstName"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="firstName"]').fill('test');
 
  // Fill in last name
  await page.locator('[data-test="lastName"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="lastName"]').fill('tester');
 
  // Fill in postal code
  await page.locator('[data-test="postalCode"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="postalCode"]').fill('456');
 
  // Click the continue button
  await page.locator('[data-test="continue"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="continue"]').click();
 
  // Wait for and click the finish button to complete the order
  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await page.locator('[data-test="finish"]').waitFor({ state: 'visible' });
  await page.locator('[data-test="finish"]').click();
 
  // Wait for and verify the order completion message is visible
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await page.locator('.complete-header').waitFor({ state: 'visible' });
  await expect(page.locator('.complete-header')).toBeVisible();
});