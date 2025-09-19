import { defineConfig, devices } from '@playwright/test';
import type { PlaywrightTestConfig } from '@playwright/test';
import * as path from 'path';

// Load environment variables based on NODE_ENV
require('dotenv').config({
  path: path.resolve(__dirname, `.env.${process.env.NODE_ENV || 'development'}`)
});

// Fallback to default .env if specific file doesn't exist
require('dotenv').config({
  path: path.resolve(__dirname, '.env')
});

const config: PlaywrightTestConfig = {
  testDir: './tests',
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  
  expect: {
    timeout: 5000
  },
  
  fullyParallel: process.env.CI ? false : true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    
    // Optional: Add slow mo if specified
    ...(process.env.SLOW_MO && { launchOptions: { 
      slowMo: parseInt(process.env.SLOW_MO) 
    }})
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // You can override headless mode per project
        headless: process.env.HEADLESS !== 'false'
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        headless: process.env.HEADLESS !== 'false'
      },
    },
  ],

  webServer: process.env.CI ? undefined : {
    command: 'npm run dev',
    url: process.env.BASE_URL || 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
};

export default config;