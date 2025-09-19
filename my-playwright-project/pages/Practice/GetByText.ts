import { Page, expect } from '@playwright/test';

export class GetByText {
    constructor (private page: Page) {}

    async getByText(){
        await expect(this.page.getByText('getByText()')).toBeVisible();
        await expect(this.page.getByText('This paragraph contains some important text that you might want to locate')).toBeVisible();
        await expect(this.page.getByText('Another paragraph with colored text for demonstration.')).toBeVisible();
        const listItem = this.page.locator('ul', {hasText: 'List item 1'});
        await expect(listItem.locator('li').nth(0)).toHaveText('List item 1');
        await expect(listItem.locator('li').nth(1)).toHaveText('List item 2 with link');
        await expect(listItem.locator('li').nth(2)).toHaveText('Special: Unique text identifier');
        await expect(this.page.getByText('Click the button above to submit your information.')).toBeVisible();
        const submitBtn = this.page.getByRole('button', { name: 'Submit Form' });
        await submitBtn.click();
    }
}