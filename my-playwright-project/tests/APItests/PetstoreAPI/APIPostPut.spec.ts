import { test, expect } from '@playwright/test';

test('Create and update multiple pets', async ({ request }) => {
  // 1️⃣ Define the initial pets
  const pets = [
    {
      id: 1001,
      category: { id: 0, name: 'dog' },
      name: 'Buddy',
      photoUrls: ['https://example.com/dog1.jpg'],
      tags: [{ id: 1, name: 'friendly' }],
      status: 'available'
    },
    {
      id: 1002,
      category: { id: 0, name: 'dog' },
      name: 'Max',
      photoUrls: ['https://example.com/dog2.jpg'],
      tags: [{ id: 2, name: 'playful' }],
      status: 'available'
    },
    {
      id: 1003,
      category: { id: 0, name: 'dog' },
      name: 'Charlie',
      photoUrls: ['https://example.com/dog3.jpg'],
      tags: [{ id: 3, name: 'loyal' }],
      status: 'available'
    },
    {
      id: 1004,
      category: { id: 0, name: 'dog' },
      name: 'Rocky',
      photoUrls: ['https://example.com/dog4.jpg'],
      tags: [{ id: 4, name: 'energetic' }],
      status: 'available'
    }
  ];

  // 2️⃣ POST: Create all pets
  for (const pet of pets) {
    const createResp = await request.post('https://petstore.swagger.io/v2/pet', {
      headers: { 'Content-Type': 'application/json', 'api_key': 'special-key' },
      data: pet
    });
    expect(createResp.ok()).toBeTruthy();
    const created = await createResp.json();
    console.log('Created Pet:', created);
  }

  // 3️⃣ Define updated pets
  const updatedPets = pets.map(p => ({
    ...p,
    name: p.name + ' Updated',
    status: ['available', 'sold', 'pending', 'sold'][pets.indexOf(p)],
    photoUrls: [`https://example.com/${p.name.toLowerCase()}-updated.jpg`],
    tags: [{ id: p.tags[0].id, name: p.tags[0].name + '-updated' }]
  }));

  // Array to collect results
  const updatedNames: string[] = [];

  // 4️⃣ PUT: Update all pets
  for (const pet of updatedPets) {
    const updateResp = await request.put('https://petstore.swagger.io/v2/pet', {
      headers: { 'Content-Type': 'application/json', 'api_key': 'special-key' },
      data: pet
    });
    expect(updateResp.ok()).toBeTruthy();
    const body = await updateResp.json();
    console.log('Updated Pet:', body);

    updatedNames.push(body.name);

    // Optional: validate tag and status
    expect(body.tags[0].name).toBe(pet.tags[0].name);
    expect(body.status).toBe(pet.status);
  }

  // 5️⃣ Assert all updated names exist
  expect(updatedNames).toEqual(
    expect.arrayContaining(['Buddy Updated', 'Max Updated', 'Charlie Updated', 'Rocky Updated'])
  );
});