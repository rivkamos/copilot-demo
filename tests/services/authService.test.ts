import { beforeEach, describe, expect, it } from '@jest/globals';

import { InMemoryUserRepository } from '../../src/models/userRepository.js';
import { AuthService } from '../../src/services/authService.js';
import { AppError } from '../../src/utils/AppError.js';

describe('AuthService', () => {
  let repository: InMemoryUserRepository;
  let authService: AuthService;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    authService = new AuthService(repository);
  });

  it('registers and logs in a user', async () => {
    const input = {
      email: 'test@example.com',
      password: 'securepass1',
      name: 'Test User',
    };

    const registered = await authService.register(input);
    expect(registered.user.email).toBe(input.email);
    expect(registered.accessToken).toBeDefined();

    const loggedIn = await authService.login({
      email: input.email,
      password: input.password,
    });
    expect(loggedIn.user.id).toBe(registered.user.id);
  });

  it('throws when registering duplicate email', async () => {
    const input = {
      email: 'dup@example.com',
      password: 'securepass1',
      name: 'Dup',
    };

    await authService.register(input);
    await expect(authService.register(input)).rejects.toThrow(AppError);
  });
});
