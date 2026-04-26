import type { APIRequestContext } from '@playwright/test';

export class ApiClient {
  constructor(private request: APIRequestContext, private baseURL = 'https://jsonplaceholder.typicode.com') {}

  getPost(id: number) {
    return this.request.get(`${this.baseURL}/posts/${id}`);
  }

  createPost(data: Record<string, unknown>) {
    return this.request.post(`${this.baseURL}/posts`, {
      data,
    });
  }

  updatePost(id: number, data: Record<string, unknown>) {
    return this.request.put(`${this.baseURL}/posts/${id}`, {
      data,
    });
  }

  deletePost(id: number) {
    return this.request.delete(`${this.baseURL}/posts/${id}`);
  }
}
