import { Page, expect } from "@playwright/test";

export class DemoblazeLogin {
    constructor(private page: Page) {}

    async Login(username: string, password: string) {
        await this.page.getByRole('link', { name: 'Log in' }).click();
        await expect(this.page.locator('#logInModal')).toBeVisible();
        await this.page.locator('#loginusername').fill(username);
        await this.page.locator('#loginpassword').fill(password);
        await this.page.getByRole('button', { name: 'Log in' }).click();
        
        // Wait for login to complete - modal should disappear
        await expect(this.page.locator('#logInModal')).toBeHidden();
    }
}