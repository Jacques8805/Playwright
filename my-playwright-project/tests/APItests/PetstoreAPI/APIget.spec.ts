import { test, expect } from '@playwright/test';

test('Create/Update pets and verify by ID', async ({ request }) => {
  // 1️⃣ Define the pets you want to create/update
  const pets = [
    {
      id: 1001,
      category: { id: 0, name: 'dog' },
      name: 'Buddy Updated',
      photoUrls: ['https://example.com/dog1-updated.jpg'],
      tags: [{ id: 1, name: 'Jolly' }],
      status: 'available',
    },
    {
      id: 1002,
      category: { id: 0, name: 'dog' },
      name: 'Max Updated',
      photoUrls: ['https://example.com/dog2-updated.jpg'],
      tags: [{ id: 2, name: 'bity' }],
      status: 'sold',
    },
    {
      id: 1003,
      category: { id: 0, name: 'dog' },
      name: 'Charlie Updated',
      photoUrls: ['https://example.com/dog3-updated.jpg'],
      tags: [{ id: 3, name: 'zoomy' }],
      status: 'pending',
    },
    {
      id: 1004,
      category: { id: 0, name: 'dog' },
      name: 'Rocky Updated',
      photoUrls: ['https://example.com/dog4-updated.jpg'],
      tags: [{ id: 4, name: 'crazy' }],
      status: 'sold',
    },
  ];

  // 2️⃣ Create/Update all pets with PUT
  for (const pet of pets) {
    const response = await request.put('https://petstore.swagger.io/v2/pet', {
      headers: {
        'Content-Type': 'application/json',
        'api_key': 'special-key',
      },
      data: pet,
    });
    expect(response.ok()).toBeTruthy();
  }

  // 3️⃣ Verify each pet individually by ID
  for (const pet of pets) {
    const response = await request.get(
      `https://petstore.swagger.io/v2/pet/${pet.id}`,
      {
        headers: { 'api_key': 'special-key' },
      }
    );
    expect(response.ok()).toBeTruthy();

    const petFromApi = await response.json();
    expect(petFromApi.name).toBe(pet.name);
    expect(petFromApi.status).toBe(pet.status);
  }
});