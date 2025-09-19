import { test, expect } from '@playwright/test';

test ('add a pet to the store', async({request}) => {
    const response = await request.post('https://petstore.swagger.io/v2/pet', {
        headers: {
            'Content-Type' : 'application/json',
            'api_key' : 'special-key'
        },
        data: {
            id: 12345,
            category: { id: 0, name: 'dog' },
            name: 'Buddy',
            photoUrls: ['https://example.com/dog.jpg'],
            tags: [{ id: 0, name: 'friendly' }],
            status: 'available'
        }
    });

    expect (response.ok()).toBeTruthy();
    console.log(await response.json());
});