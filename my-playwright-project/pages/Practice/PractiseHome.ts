import { Page, expect } from "@playwright/test";
import { dumpFrameTree } from "../../helpers/frameTreeHelper";

export class PractiseHome {
    constructor (private page: Page) {}

    async goto() {
        await this.page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
        dumpFrameTree (this.page.mainFrame());
        await expect(this.page).toHaveTitle(/Automation Testing Practice: PlaywrightPractice/);
    }
}