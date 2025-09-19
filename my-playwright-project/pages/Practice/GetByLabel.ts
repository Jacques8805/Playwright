import { Page, expect } from '@playwright/test';

export class GetByLabel {
    constructor (private page: Page) {}

    async getByLabel(emailAddress: string, password: string, age: string) {
        await expect(this.page.getByText('getByLabel() Locators')).toBeVisible();
        await this.page.getByLabel('Email Address').fill(emailAddress);
        await this.page.getByLabel('Password').fill(password);
        await this.page.getByLabel('Your Age').fill(age);
        await this.page.getByLabel('Standard').check();
        await this.page.getByLabel('Express').check();
    }
}