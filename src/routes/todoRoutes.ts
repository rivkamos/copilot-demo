import { Router } from 'express';

import type { TodoController } from '../controllers/todoController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export function createTodoRoutes(todoController: TodoController): Router {
  const router = Router();

  router.patch('/:id/complete', asyncHandler(todoController.complete));

  return router;
}
