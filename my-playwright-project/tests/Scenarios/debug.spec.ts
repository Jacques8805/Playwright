import { test } from '@playwright/test';

test('debug test', async ({ page }) => {
  await page.goto('https://example.com');
  await page.waitForTimeout(2000); // Pause to see what happens
});