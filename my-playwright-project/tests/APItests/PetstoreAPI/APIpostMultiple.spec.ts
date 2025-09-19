import { test, expect} from '@playwright/test';

test('Add multiple pets', async ({request}) => {
    const pets = [
        {
            id: 1001,
            category: { id: 0, name: 'dog' },
            name: 'Buddy',
            photoUrls: ['https://example.com/dog1.jpg'],
            tags: [{ id: 0, name: 'friendly' }],
            status: 'available'
        },
        {
            id: 1002,
            category: { id: 0, name: 'dog' },
            name: 'Max',
            photoUrls: ['https://example.com/dog2.jpg'],
            tags: [{ id: 1, name: 'playful' }],
            status: 'available'
        },
        {
            id: 1003,
            category: { id: 0, name: 'dog' },
            name: 'Charlie',
            photoUrls: ['https://example.com/dog3.jpg'],
            tags: [{ id: 2, name: 'loyal' }],
            status: 'available'
        },
        {
            id: 1004,
            category: { id: 0, name: 'dog' },
            name: 'Rocky',
            photoUrls: ['https://example.com/dog4.jpg'],
            tags: [{ id: 3, name: 'energetic' }],
            status: 'available'
        }
    ];

    for (const pet of pets){
        const response = await request.post('https://petstore.swagger.io/v2/pet',{
            headers: {
                'Content-Type': 'application/json',
                'api_key': 'special-key'
            },
            data: pet
        });
        expect(response.ok()).toBeTruthy();
        const body = await response.json();
        console.log('Created Pet:', body);

        expect(body.name).toBe(pet.name);
        expect(body.id).toBe(pet.id);
    }
});