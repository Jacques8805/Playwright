import { test, expect } from '@playwright/test';
import { DemoblazeAPI } from '../../pages/Demoblaze/demoblazeAPI';

test.describe('Demoblaze API Login - Isolation Tests', () => {
  let api: DemoblazeAPI;

  test.beforeEach(async ({ request }) => {
    api = new DemoblazeAPI(request);
  });

  test('Test API login with test credentials', async () => {
    console.log('Testing API login with credentials: test/test');
    
    try {
      const token = await api.login('test', 'test');
      console.log('✅ API Login Successful!');
      console.log('Received token:', token);
      expect(token).toBeTruthy();
      expect(typeof token).toBe('string');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.log('❌ API Login Failed:', errorMessage);
      throw error;
    }
  });

  test('Debug API response format', async ({ request }) => {
    console.log('Debugging API response...');
    
    const response = await request.post('https://api.demoblaze.com/login', {
      data: {
        username: 'test',
        password: 'test'
      },
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    console.log('Status:', response.status());
    console.log('Headers:', response.headers());
    
    const responseBody = await response.text();
    console.log('Raw response:', responseBody);
    
    try {
      const jsonResponse = JSON.parse(responseBody);
      console.log('Parsed JSON:', jsonResponse);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : String(e);
      console.log('Response is not JSON:', responseBody);
    }
  });

  test('Try different request formats', async ({ request }) => {
  const testCases = [
    {
      name: 'Standard JSON',
      data: { username: 'test', password: 'test' },
      headers: { 'Content-Type': 'application/json' }
    },
    {
      name: 'Form data format',
      data: { username: 'test', password: 'test' },
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    },
    {
      name: 'With origin header',
      data: { username: 'test', password: 'test' },
      headers: { 
        'Content-Type': 'application/json',
        'Origin': 'https://www.demoblaze.com'
      }
    }
  ];

  for (const testCase of testCases) {
    console.log(`\nTesting: ${testCase.name}`);
    
    try {
      // Create a filtered headers object that only includes string values
      const filteredHeaders: Record<string, string> = {};
      if (testCase.headers) {
        Object.entries(testCase.headers).forEach(([key, value]) => {
          if (typeof value === 'string') {
            filteredHeaders[key] = value;
          }
        });
      }

      const response = await request.post('https://api.demoblaze.com/login', {
        data: testCase.data,
        headers: filteredHeaders
      });

      const responseText = await response.text();
      console.log('Raw response:', responseText);
      
      try {
        const responseBody = JSON.parse(responseText);
        console.log('Parsed JSON:', responseBody);
        
        if (responseBody.token) {
          console.log('✅ Success with format:', testCase.name);
          return;
        }
      } catch (e) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        console.log('Response is not JSON');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.log('❌ Failed:', errorMessage);
    }
  }
});

  test('Check if API endpoint exists with different methods', async ({ request }) => {
    const methods = ['POST', 'GET', 'PUT'];
    const endpoints = [
      'https://api.demoblaze.com/login',
      'https://www.demoblaze.com/login',
      'https://demoblaze.com/api/login'
    ];

    for (const endpoint of endpoints) {
      for (const method of methods) {
        console.log(`\nTesting ${method} ${endpoint}`);
        
        try {
          const response = await request.fetch(endpoint, {
            method: method,
            headers: { 'Content-Type': 'application/json' }
          });
          
          console.log(`Status: ${response.status()}`);
          if (response.status() !== 404 && response.status() !== 405) {
            console.log('✅ Endpoint exists and responds!');
            const body = await response.text();
            console.log('Response:', body.substring(0, 100) + '...');
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : String(error);
          console.log('Error:', errorMessage);
        }
      }
    }
  });

  test('Test debugRequest method', async () => {
    console.log('Testing debugRequest method...');
    
    try {
      const result = await api.debugRequest('test', 'test');
      console.log('Debug request result:', result);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.log('Debug request failed:', errorMessage);
    }
  });
});