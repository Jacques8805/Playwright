import { Page, expect} from '@playwright/test';

export class CheckoutTwoPage {
    constructor(private page: Page) {}

    async CheckoutStepTwo(){
        await expect(this.page).toHaveURL(/checkout-step-two/);
        await this.page.locator('[data-test="finish"]').click();
    }
}