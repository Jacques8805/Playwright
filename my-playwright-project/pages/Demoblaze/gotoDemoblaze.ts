import { Page, expect } from "@playwright/test";

export class GotoDemoblaze {
    constructor(private page: Page) {}

    async navigateToDemoblaze() {
        await this.page.goto('https://www.demoblaze.com/');
        // Optional: Add a verification that page loaded correctly
        await expect(this.page).toHaveTitle('STORE');
    }
}