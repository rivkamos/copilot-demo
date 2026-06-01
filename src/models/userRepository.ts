import { v4 as uuidv4 } from 'uuid';

import type { CreateUserInput, User } from './user.js';

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(input: CreateUserInput, passwordHash: string): Promise<User>;
}

export class InMemoryUserRepository implements UserRepository {
  private readonly users = new Map<string, User>();

  findById(id: string): Promise<User | null> {
    return Promise.resolve(this.users.get(id) ?? null);
  }

  findByEmail(email: string): Promise<User | null> {
    const normalizedEmail = email.toLowerCase();
    for (const user of this.users.values()) {
      if (user.email === normalizedEmail) {
        return Promise.resolve(user);
      }
    }
    return Promise.resolve(null);
  }

  create(input: CreateUserInput, passwordHash: string): Promise<User> {
    const now = new Date();
    const user: User = {
      id: uuidv4(),
      email: input.email.toLowerCase(),
      passwordHash,
      name: input.name,
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(user.id, user);
    return Promise.resolve(user);
  }

  clear(): void {
    this.users.clear();
  }
}

export const userRepository = new InMemoryUserRepository();
