import { APIRequestContext, expect, Page } from '@playwright/test';

export class DemoblazeAPI {
  testCredentials(username: string, password: string) {
      throw new Error("Method not implemented.");
  }
  constructor(private request: APIRequestContext) {}

  async login(username: string, password: string): Promise<string> {
    console.log(`Attempting API login with: ${username}/${password}`);
    
    const response = await this.request.post('https://api.demoblaze.com/login', {
      data: {
        username: username,
        password: password
      },
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    console.log(`Response status: ${response.status()}`);
    
    // First, get the response as text to handle both JSON and non-JSON responses
    const responseText = await response.text();
    console.log('Raw response:', responseText);

    let responseBody: any;
    try {
      responseBody = JSON.parse(responseText);
      console.log('Parsed JSON response:', responseBody);
    } catch (e) {
      // If response is not JSON, treat it as an error
      throw new Error(`Non-JSON response received: ${responseText.substring(0, 100)}...`);
    }

    if (response.status() !== 200) {
      throw new Error(`HTTP ${response.status()}: ${JSON.stringify(responseBody)}`);
    }

    if (responseBody.errorMessage) {
      throw new Error(`API Error: ${responseBody.errorMessage}`);
    }
    
    if (!responseBody.token) {
      throw new Error('No token found in response. Response: ' + JSON.stringify(responseBody));
    }
    
    return responseBody.token;
  }

  async debugRequest(username: string, password: string) {
    console.log('=== DEBUG REQUEST ===');
    
    const response = await this.request.post('https://api.demoblaze.com/login', {
      data: { username, password },
      headers: { 'Content-Type': 'application/json' }
    });

    console.log('Status:', response.status());
    console.log('Headers:', response.headers()); // Fixed: removed Object.fromEntries()
    
    const textResponse = await response.text();
    console.log('Raw response:', textResponse);
    
    try {
      const jsonResponse = JSON.parse(textResponse);
      console.log('Parsed JSON:', jsonResponse);
      return jsonResponse;
    } catch {
      console.log('Response is not valid JSON');
      return textResponse;
    }
  }

  async setAuthToken(page: Page, token: string): Promise<void> {
    await page.addInitScript((token) => {
      window.localStorage.setItem('authToken', token);
      console.log('Token set in localStorage:', token);
    }, token);
  }
}