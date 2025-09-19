import { Page, expect } from '@playwright/test';

export class GetByRole {
    constructor (private page: Page) {}

    async getByRoleButtons() {
        await expect(this.page.getByRole('heading', {name: 'Buttons'})).toBeVisible();
        await this.page.getByRole('button', {name:  'Primary Action'}).click();
        await this.page.getByRole('button', {name: 'Toggle Button'}).click();
    }

    async getByRoleFormsE(username: string) {
        await expect(this.page.getByRole('heading', {name: 'Form Elements'})).toBeVisible();
        await this.page.getByRole('textbox', {name: 'username'}).fill(username);
        await this.page.getByRole('checkbox', {name: 'Accept terms'}).click();
    }
    
    async getByRoleNav() {
        const nav = this.page.getByRole('navigation');
        const links = ['Home', 'Products', 'Contact'];

        for (const link of links) {
            await nav.getByRole('menuitem', {name: link}).click();
        }
    }

    async gerByRoleAlert() {
        const alert = this.page.getByRole('alert');
        await expect(alert).toHaveText('This is an important alert message!');
        await expect(this.page.getByRole('button', {name: 'Div with button role'})).toBeVisible();
    }
}