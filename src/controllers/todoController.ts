import type { Request, Response } from 'express';

import type { TodoService } from '../services/todoService.js';
import { AppError } from '../utils/AppError.js';

export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  complete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    if (typeof id !== 'string') {
      throw new AppError('Invalid todo id', 400);
    }

    const todo = await this.todoService.complete(id);
    res.status(200).json({
      success: true,
      data: { todo },
    });
  };
}
