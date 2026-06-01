import { beforeEach, describe, expect, it } from '@jest/globals';

import { todoRepository } from '../src/models/todoRepository.js';
import { getAgent, resetStore } from './helpers/testApp.js';

describe('PATCH /api/todos/:id/complete', () => {
  beforeEach(() => {
    resetStore();
  });

  it('marks a todo as completed and returns 200', async () => {
    const created = await todoRepository.create({ title: 'Buy groceries' });

    const response = await getAgent().patch(`/api/todos/${created.id}/complete`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.todo).toMatchObject({
      id: created.id,
      title: 'Buy groceries',
      completed: true,
    });
    const updatedAt = response.body.data.todo.updatedAt as string;
    expect(new Date(updatedAt).getTime()).toBeGreaterThanOrEqual(created.updatedAt.getTime());
  });

  it('returns 404 when todo does not exist', async () => {
    const response = await getAgent().patch(
      '/api/todos/00000000-0000-4000-8000-000000000000/complete',
    );

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('Todo not found');
  });

  it('is idempotent when todo is already completed', async () => {
    const created = await todoRepository.create({ title: 'Walk the dog' });
    await getAgent().patch(`/api/todos/${created.id}/complete`);

    const response = await getAgent().patch(`/api/todos/${created.id}/complete`);

    expect(response.status).toBe(200);
    expect(response.body.data.todo.completed).toBe(true);
  });
});
