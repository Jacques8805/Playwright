export const env = {
  // Application
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Test credentials
  testUsername: process.env.TEST_USERNAME || 'testuser',
  testPassword: process.env.TEST_PASSWORD || 'password123',
  adminUsername: process.env.ADMIN_USERNAME || 'admin',
  adminPassword: process.env.ADMIN_PASSWORD || 'adminpass',
  
  // API
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:8080/api',
  apiKey: process.env.API_KEY || '',
  
  // Test configuration
  headless: process.env.HEADLESS !== 'false',
  slowMo: parseInt(process.env.SLOW_MO || '0'),
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  
  // CI
  isCI: process.env.CI === 'true',
};

// Helper function to get environment variable with fallback
export function getEnv(key: string, defaultValue: string = ''): string {
  return process.env[key] || defaultValue;
}

// Type-safe environment variable access
export function getEnvNumber(key: string, defaultValue: number): number {
  const value = process.env[key];
  return value ? parseInt(value) : defaultValue;
}

export function getEnvBoolean(key: string, defaultValue: boolean): boolean {
  const value = process.env[key];
  if (value === 'true') return true;
  if (value === 'false') return false;
  return defaultValue;
}