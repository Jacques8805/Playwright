import { Page, expect } from '@playwright/test';

export class OrderCompletePage {
    constructor(private page: Page) {}

    async orderComplete(){
        await expect(this.page).toHaveURL(/checkout-complete/);
        await expect(this.page.locator('.complete-header')).toBeVisible();
        await this.page.locator('[data-test="back-to-products"]').click();
        await expect(this.page).toHaveURL(/inventory/);
        await this.page.close();
    }
}