import { beforeEach, describe, expect, it } from '@jest/globals';

import { getAgent, resetStore } from './helpers/testApp.js';

const validUser = {
  email: 'alice@example.com',
  password: 'password123',
  name: 'Alice',
};

describe('Auth API', () => {
  beforeEach(() => {
    resetStore();
  });

  describe('POST /api/auth/register', () => {
    it('registers a new user and returns a token', async () => {
      const response = await getAgent().post('/api/auth/register').send(validUser);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user).toMatchObject({
        email: validUser.email,
        name: validUser.name,
      });
      expect(response.body.data.user.id).toBeDefined();
      expect(response.body.data.user.passwordHash).toBeUndefined();
      expect(response.body.data.accessToken).toBeDefined();
    });

    it('returns 409 when email is already registered', async () => {
      await getAgent().post('/api/auth/register').send(validUser);
      const response = await getAgent().post('/api/auth/register').send(validUser);

      expect(response.status).toBe(409);
      expect(response.body.success).toBe(false);
    });

    it('returns 400 for invalid input', async () => {
      const response = await getAgent()
        .post('/api/auth/register')
        .send({ email: 'not-an-email', password: 'short', name: '' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      await getAgent().post('/api/auth/register').send(validUser);
    });

    it('returns a token for valid credentials', async () => {
      const response = await getAgent().post('/api/auth/login').send({
        email: validUser.email,
        password: validUser.password,
      });

      expect(response.status).toBe(200);
      expect(response.body.data.accessToken).toBeDefined();
      expect(response.body.data.user.email).toBe(validUser.email);
    });

    it('returns 401 for invalid credentials', async () => {
      const response = await getAgent().post('/api/auth/login').send({
        email: validUser.email,
        password: 'wrongpassword',
      });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });
});
