import { beforeEach, describe, expect, it } from '@jest/globals';

import { InMemoryTodoRepository } from '../../src/models/todoRepository.js';
import { TodoService } from '../../src/services/todoService.js';
import { AppError } from '../../src/utils/AppError.js';

describe('TodoService', () => {
  let repository: InMemoryTodoRepository;
  let todoService: TodoService;

  beforeEach(() => {
    repository = new InMemoryTodoRepository();
    todoService = new TodoService(repository);
  });

  it('completes an existing todo', async () => {
    const created = await repository.create({ title: 'Read docs' });

    const todo = await todoService.complete(created.id);

    expect(todo.completed).toBe(true);
    expect(todo.id).toBe(created.id);
  });

  it('throws 404 when todo is missing', async () => {
    await expect(
      todoService.complete('00000000-0000-4000-8000-000000000000'),
    ).rejects.toThrow(AppError);
  });
});
