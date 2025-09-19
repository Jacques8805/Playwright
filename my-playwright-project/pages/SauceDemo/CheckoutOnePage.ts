import { Page, expect } from '@playwright/test';

export class CheckoutOnePage {
    constructor(private page: Page) {}

    async CheckoutStepOne(firstName: string, lastName: string, postalCode: string){
        await expect(this.page).toHaveURL(/checkout-step-one/);
        await this.page.locator('[data-test="firstName"]').fill(firstName);
        await this.page.locator('[data-test="lastName"]').fill(lastName);
        await this.page.locator('[data-test="postalCode"]').fill(postalCode);
        await this.page.locator('[data-test="continue"]').click();
    }
}