import { v4 as uuidv4 } from 'uuid';

import type { CreateTodoInput, Todo } from './todo.js';

export interface TodoRepository {
  findById(id: string): Promise<Todo | null>;
  create(input: CreateTodoInput): Promise<Todo>;
  markComplete(id: string): Promise<Todo | null>;
}

export class InMemoryTodoRepository implements TodoRepository {
  private readonly todos = new Map<string, Todo>();

  findById(id: string): Promise<Todo | null> {
    return Promise.resolve(this.todos.get(id) ?? null);
  }

  create(input: CreateTodoInput): Promise<Todo> {
    const now = new Date();
    const todo: Todo = {
      id: uuidv4(),
      title: input.title,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    this.todos.set(todo.id, todo);
    return Promise.resolve(todo);
  }

  markComplete(id: string): Promise<Todo | null> {
    const todo = this.todos.get(id);
    if (!todo) {
      return Promise.resolve(null);
    }

    const updated: Todo = {
      ...todo,
      completed: true,
      updatedAt: new Date(),
    };
    this.todos.set(id, updated);
    return Promise.resolve(updated);
  }

  clear(): void {
    this.todos.clear();
  }
}

export const todoRepository = new InMemoryTodoRepository();
