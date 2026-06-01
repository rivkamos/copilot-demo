import type { TodoRepository } from '../models/todoRepository.js';
import type { Todo } from '../models/todo.js';
import { AppError } from '../utils/AppError.js';

export class TodoService {
  constructor(private readonly todoRepository: TodoRepository) {}

  async complete(id: string): Promise<Todo> {
    const todo = await this.todoRepository.markComplete(id);
    if (!todo) {
      throw new AppError('Todo not found', 404);
    }
    return todo;
  }
}
