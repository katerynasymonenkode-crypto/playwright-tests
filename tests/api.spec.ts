import { test, expect } from '@playwright/test';
import { ApiClient } from '../api/ApiClient';

test.describe('API Tests', () => {
  test('Should fetch public API data', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.getPost(1);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const payload = await response.json();
    expect(payload).toMatchObject({
      id: 1,
      userId: 1,
    });
  });

  test('Should create a resource via API', async ({ request }) => {
    const api = new ApiClient(request);
    const newPost = {
      title: 'Playwright API test',
      body: 'Testing API endpoints with Playwright',
      userId: 1,
    };

    const response = await api.createPost(newPost);
    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toContain('application/json');

    const createdPayload = await response.json();
    expect(createdPayload).toMatchObject(newPost);
    expect(createdPayload).toHaveProperty('id');
  });

  test('Should update an existing resource via API', async ({ request }) => {
    const api = new ApiClient(request);
    const updatedPost = {
      id: 1,
      title: 'Playwright API updated test',
      body: 'Updated body content',
      userId: 1,
    };

    const response = await api.updatePost(1, updatedPost);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const payload = await response.json();
    expect(payload).toMatchObject(updatedPost);
  });

  test('Should delete a resource via API', async ({ request }) => {
    const api = new ApiClient(request);
    const response = await api.deletePost(1);
    expect(response.status()).toBe(200);
    expect(await response.text()).toBe('{}');
  });
});
