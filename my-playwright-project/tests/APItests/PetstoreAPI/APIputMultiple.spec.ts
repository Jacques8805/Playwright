import { test, expect } from '@playwright/test';

test('Update multiple pets', async({request}) => {
    const pets = [
        {
            id: 1001,
            category: { id: 0, name: 'dog' },
            name: 'Buddy Updated',
            photoUrls: ['https://example.com/dog1-updated.jpg'],
            tags: [{ id: 1, name: 'jolly' }],
            status: 'available'
        },
        {
            id: 1002,
            category: { id: 0, name: 'dog' },
            name: 'Max Updated',
            photoUrls: ['https://example.com/dog2-updated.jpg'],
            tags: [{ id: 2, name: 'bity' }],
            status: 'sold'
        },
        {
            id: 1003,
            category: { id: 0, name: 'dog' },
            name: 'Charlie Updated',
            photoUrls: ['https://example.com/dog3-updated.jpg'],
            tags: [{ id: 3, name: 'zoomy' }],
            status: 'pending'
        },
        {
            id: 1004,
            category: { id: 0, name: 'dog' },
            name: 'Rocky Updated',
            photoUrls: ['https://example.com/dog4-updated.jpg'],
            tags: [{ id: 4, name: 'crazy' }],
            status: 'sold'
        }
    ];
    
    // Array to collect updated pet names
    const updatedNames: string[] = [];

    for (const pet of pets){
        const response = await request.put('https://petstore.swagger.io/v2/pet', {
            headers: {
                'Content-Type': 'application/json',
                'api_key': 'special-key'
            },
            data: pet
        });
        expect(response.ok()).toBeTruthy();
        const body = await response.json();
        console.log('Updated Pets:', body);

        // Collect the updated name
        updatedNames.push(body.name);
    }
    expect(updatedNames).toEqual(
    expect.arrayContaining(['Buddy Updated', 'Max Updated', 'Charlie Updated', 'Rocky Updated'])
  );
});