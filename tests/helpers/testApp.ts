import type { Application } from 'express';
import request from 'supertest';

import { createApp } from '../../src/app.js';
import { todoRepository } from '../../src/models/todoRepository.js';
import { userRepository } from '../../src/models/userRepository.js';

let app: Application | null = null;

export function getTestApp(): Application {
  app ??= createApp();
  return app;
}

export function getAgent(): request.Agent {
  return request(getTestApp());
}

export function resetStore(): void {
  userRepository.clear();
  todoRepository.clear();
}
