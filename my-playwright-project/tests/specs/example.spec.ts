import { test, expect } from '@playwright/test';
import { env } from '../../src/utils/env';

test.describe('Login Tests', () => {
  test('should login with test user', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('#username', env.testUsername);
    await page.fill('#password', env.testPassword);
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('/dashboard');
  });

  test('should login with admin user', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('#username', env.adminUsername);
    await page.fill('#password', env.adminPassword);
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('/admin/dashboard');
  });
});