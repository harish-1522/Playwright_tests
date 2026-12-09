import { test, expect } from '@playwright/test';

// API testing practice — Playwright can test REST APIs too!
test.describe('API testing with Playwright', () => {
  const baseURL = 'https://jsonplaceholder.typicode.com';

  test('GET a single post', async ({ request }) => {
    const response = await request.get(`${baseURL}/posts/1`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
    expect(body).toHaveProperty('title');
  });

  test('POST creates a new resource', async ({ request }) => {
    const response = await request.post(`${baseURL}/posts`, {
      data: {
        title: 'My practice post',
        body: 'Learning Playwright API testing',
        userId: 1,
      },
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('My practice post');
  });

  test('GET list of users', async ({ request }) => {
    const response = await request.get(`${baseURL}/users`);
    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('email');
  });
});
