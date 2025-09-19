import { test } from '@playwright/test';
import { DemoblazeAPI } from '../pages/Demoblaze/demoblazeAPI';

test.describe('Discover Valid API Credentials', () => {
  let api: DemoblazeAPI;

  test.beforeEach(async ({ request }) => {
    api = new DemoblazeAPI(request);
  });

  test('Test common credential combinations', async () => {
    const credentialCombinations = [
      // Common test credentials
      { username: 'admin', password: 'admin' },
      { username: 'user', password: 'user' },
      { username: 'testuser', password: 'testpass' },
      { username: 'demo', password: 'demo' },
      { username: 'qa', password: 'qa' },
      
      // Variations of 'test'
      { username: 'test', password: 'test123' },
      { username: 'test', password: 'Test123' },
      { username: 'test', password: 'Test123!' },
      { username: 'testuser', password: 'test' },
      
      // Common patterns
      { username: 'admin', password: 'password' },
      { username: 'user', password: 'password' },
      { username: 'test', password: 'password' },
      
      // Try the UI credentials that work
      { username: 'test', password: 'test' }, // This works in UI but not API
    ];

    let validCredentials = null;

    for (const creds of credentialCombinations) {
      console.log(`Testing: ${creds.username}/${creds.password}`);
      
      try {
        const token = await api.login(creds.username, creds.password);
        validCredentials = { ...creds, token };
        console.log(`✅ SUCCESS! Valid credentials: ${creds.username}/${creds.password}`);
        console.log(`Token: ${token}`);
        break;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        if (errorMessage.includes('Wrong password')) {
          console.log(`❌ Wrong password: ${creds.username}/${creds.password}`);
        } else {
          console.log(`⚠️  Other error: ${errorMessage}`);
        }
      }
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    if (validCredentials) {
      console.log('\n🎉 Found valid API credentials!');
      console.log('Username:', validCredentials.username);
      console.log('Password:', validCredentials.password);
      console.log('Token:', validCredentials.token);
    } else {
      console.log('\n❌ No valid API credentials found among common combinations');
      console.log('The API may use a different authentication mechanism than the UI');
    }
  });
});