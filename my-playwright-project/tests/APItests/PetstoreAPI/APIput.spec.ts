import { test, expect } from '@playwright/test';

test('Update an existing pet', async({request}) => {
    const response = await request.put('https://petstore.swagger.io/v2/pet', {
        headers: {
            'Content-Type' : 'application/json',
            'api_key' : 'special-key'
        },
        data: {
            id: 12345,
            category: { id: 0, name: 'Dog' },
            name: 'George Updated',
            photoUrls: ['https://example.com/dog-updated.jpg'],
            tags: [{id: 1, name: 'Jolly'}],
            status: "Sold"
        }
    });
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    console.log(body);

    // Optional: validate updated fields
    expect(body.name).toBe('George Updated');
    expect(body.tags[0]).toEqual({ id: 1, name: 'Jolly' });
    expect(body.status).toBe('Sold');
})