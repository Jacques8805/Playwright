import { Page, APIRequestContext, expect } from "@playwright/test";
import { DemoblazeAPI } from './demoblazeAPI';
import { DemoblazeLogin } from './demoblazeLogin';
import { GotoDemoblaze } from './gotoDemoblaze';

export class DemoblazeTestManager {
  private api: DemoblazeAPI;
  private ui: DemoblazeLogin;
  private navigator: GotoDemoblaze;

  constructor(private page: Page, request: APIRequestContext) {
    this.api = new DemoblazeAPI(request);
    this.ui = new DemoblazeLogin(page);
    this.navigator = new GotoDemoblaze(page);
  }

  async initialize() {
    await this.navigator.navigateToDemoblaze();
  }

  // Fast login using API only
  async loginViaAPI(username: string, password: string): Promise<void> {
    const token = await this.api.login(username, password);
    await this.api.setAuthToken(this.page, token);
    await this.navigator.navigateToDemoblaze(); // Navigate AFTER setting token
    await this.verifyLoginSuccess(username);
  }

  // Traditional UI login
  async loginViaUI(username: string, password: string): Promise<void> {
    await this.initialize(); // Navigate first
    await this.ui.Login(username, password);
    await this.verifyLoginSuccess(username);
  }

  // Hybrid approach: API login + UI verification
  async hybridLogin(username: string, password: string): Promise<void> {
    try {
      // Fast API login
      const token = await this.api.login(username, password);
      await this.api.setAuthToken(this.page, token);
      await this.navigator.navigateToDemoblaze(); // Navigate AFTER setting token
      await this.verifyLoginSuccess(username);
    } catch (apiError) {
      console.log('API login failed, falling back to UI login');
      await this.loginViaUI(username, password);
    }
  }

  private async verifyLoginSuccess(username: string): Promise<void> {
    await expect(this.page.locator('#nameofuser')).toBeVisible({ timeout: 10000 });
    await expect(this.page.locator('#nameofuser')).toContainText(username);
  }

  async logout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Log out' }).click();
    await expect(this.page.getByRole('link', { name: 'Log in' })).toBeVisible();
  }
}