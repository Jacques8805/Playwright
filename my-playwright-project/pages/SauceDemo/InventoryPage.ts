import { Page } from "@playwright/test";
import { dumpFrameTree } from '../../helpers/frameTreeHelper';

export class InventoryPage {
    constructor(private page: Page) {}

    async SortByLowToHigh(){
        // Call our helper to log all frames
        dumpFrameTree(this.page.mainFrame());
        await this.page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    }

    async AddItemToCart(){
        await this.page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    }

    async openCart(){
        await this.page.locator('[data-test="shopping-cart-link"]').click();
    }
}