import { Page } from '@playwright/test';

export async function takeScreenshot(page: Page, name: string) {
  await page.screenshot({ path: `screenshots/${name}-${Date.now()}.png` });
}

export function generateRandomEmail(): string {
  return `test${Math.random().toString(36).substring(2, 10)}@example.com`;
}

export async function waitForNetworkIdle(page: Page, timeout = 5000) {
  await page.waitForLoadState('networkidle', { timeout });
}