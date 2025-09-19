import { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  console.log('Global setup running...');
  // Setup test database, create test users, etc.
}

export default globalSetup;