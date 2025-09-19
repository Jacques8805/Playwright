import { test, expect } from '@playwright/test';
import { DemoblazeAPI } from '../../pages/Demoblaze/demoblazeAPI';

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
      
      // Empty credentials (should fail but let's test)
      { username: '', password: '' },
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

  test('Check if API requires different parameters', async ({ request }) => {
    console.log('Testing different request parameter formats...');
    
    const testPayloads = [
      {
        name: 'Standard format',
        data: { username: 'test', password: 'test' }
      },
      {
        name: 'With email instead of username',
        data: { email: 'test@test.com', password: 'test' }
      },
      {
        name: 'With different case',
        data: { userName: 'test', passWord: 'test' }
      },
      {
        name: 'With additional fields',
        data: { username: 'test', password: 'test', rememberMe: true }
      }
    ];

    for (const payload of testPayloads) {
      console.log(`\nTesting: ${payload.name}`);
      
      try {
        const response = await request.post('https://api.demoblaze.com/login', {
          data: payload.data,
          headers: { 'Content-Type': 'application/json' }
        });

        const responseText = await response.text();
        console.log('Response:', responseText);
        
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.log('Error:', errorMessage);
      }
    }
  });
});