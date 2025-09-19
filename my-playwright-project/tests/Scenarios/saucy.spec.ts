import { test, expect} from '@playwright/test';

test('login to saucedemo and complete a checkout with the lowest priced item',  async ({page, request}) => {
await page.goto('https://www.saucedemo.com/');

    //input username
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');

    //Input password
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');

    //perform login
    await page.locator('[data-test="login-button"]').click();

    //select filter
    await page.locator('[data-test="product-sort-container"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="product-sort-container"]').click();

    //select filter option from low to high
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    //select lowest priced item
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();

    //click on shopping cart
    await page.locator('[data-test="shopping-cart-link"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="shopping-cart-link"]').click();

    //select checkout button
    await page.locator('[data-test="checkout"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="checkout"]').click();

    //fill first name
    await page.locator('[data-test="firstName"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="firstName"]').fill('tester');

    //fill last name
    await page.locator('[data-test="lastName"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="lastName"]').fill('tester');

    //fill zipcode
    await page.locator('[data-test="postalCode"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="postalCode"]').fill('123');

    //click continue
    await page.locator('[data-test="continue"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="continue"]').click();

    //select finish
    await page.locator('[data-test="finish"]').waitFor({ state: 'visible' });
    await page.locator('[data-test="finish"]').click();

    // Wait for and verify the order completion message is visible
    await page.locator('[data-test="complete-header"]').waitFor({state: 'visible'});
    await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
