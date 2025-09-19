import { test } from '@playwright/test';
import { LoginPage } from '../../pages/SauceDemo/LoginPage';
import { InventoryPage } from '../../pages/SauceDemo/InventoryPage';
import { CartPage } from '../../pages/SauceDemo/CartPage';
import { CheckoutOnePage } from '../../pages/SauceDemo/CheckoutOnePage';
import { CheckoutTwoPage } from '../../pages/SauceDemo/CheckoutTwoPage';
import { OrderCompletePage } from '../../pages/SauceDemo/OrderCompletePage';

test ('complete purchase flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutonePage = new CheckoutOnePage(page);
    const checkouttwoPage = new CheckoutTwoPage(page);
    const ordercompletePage = new OrderCompletePage(page);

    //Go to sauce demo website and login
    await loginPage.goto();

    await loginPage.login('standard_user', 'secret_sauce');

    //Select lowest price item and add to cart
    await inventoryPage.SortByLowToHigh();
    await inventoryPage.AddItemToCart();
    await inventoryPage.openCart();

    //Go to cart page and perform click on checkout
    await cartPage.checkout();

    //Complete details on checkout step 1 page
    await checkoutonePage.CheckoutStepOne('JacquesTester', 'test', '159');

    //Finish order
    await checkouttwoPage.CheckoutStepTwo();

    //Verify that the purchase was successfull
    await ordercompletePage.orderComplete();
})