import { beforeEach, describe, expect, it } from '@jest/globals';

import { getAgent, resetStore } from './helpers/testApp.js';

const validUser = {
  email: 'bob@example.com',
  password: 'password123',
  name: 'Bob',
};

async function registerAndGetToken(): Promise<{ token: string; userId: string }> {
  const response = await getAgent().post('/api/auth/register').send(validUser);
  return {
    token: response.body.data.accessToken as string,
    userId: response.body.data.user.id as string,
  };
}

describe('Users API', () => {
  beforeEach(() => {
    resetStore();
  });

  describe('GET /api/users/me', () => {
    it('returns the authenticated user profile', async () => {
      const { token } = await registerAndGetToken();

      const response = await getAgent()
        .get('/api/users/me')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.data.user).toMatchObject({
        email: validUser.email,
        name: validUser.name,
      });
    });

    it('returns 401 without a token', async () => {
      const response = await getAgent().get('/api/users/me');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/users/:id', () => {
    it('returns a user by id when authenticated', async () => {
      const { token, userId } = await registerAndGetToken();

      const response = await getAgent()
        .get(`/api/users/${userId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.data.user.id).toBe(userId);
    });

    it('returns 404 for unknown user id', async () => {
      const { token } = await registerAndGetToken();

      const response = await getAgent()
        .get('/api/users/00000000-0000-4000-8000-000000000000')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });
});
