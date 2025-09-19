import { test, expect } from '@playwright/test';
import { DemoblazeTestManager } from '../../pages/Demoblaze/demoblazeTestManager';

test.describe('Demoblaze Login Tests', () => {
  test('Login via API @fast', async ({ page, request }) => {
    const demoblaze = new DemoblazeTestManager(page, request);
    await demoblaze.loginViaAPI('test', 'test');
    // Add your authenticated test steps here
  });

  test('Login via UI @slow', async ({ page, request }) => {
    const demoblaze = new DemoblazeTestManager(page, request);
    await demoblaze.loginViaUI('test', 'test');
    // Add your authenticated test steps here
  });

  test('Hybrid login approach @fast', async ({ page, request }) => {
    const demoblaze = new DemoblazeTestManager(page, request);
    await demoblaze.hybridLogin('test', 'test');
    // Add your authenticated test steps here
  });

  test('Just navigate without login', async ({ page, request }) => {
    const demoblaze = new DemoblazeTestManager(page, request);
    await demoblaze.initialize(); // Just navigate, no login
    // Add your non-authenticated test steps here
  });
});