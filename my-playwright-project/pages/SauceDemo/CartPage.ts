import { Page, expect} from '@playwright/test';

export class CartPage {
    constructor (private page: Page) {}

    async checkout(){
        await expect(this.page).toHaveURL(/cart/);
        await this.page.locator('[data-test="checkout"]').click();
    }
}