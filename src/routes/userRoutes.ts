import { Router } from 'express';

import type { UserController } from '../controllers/userController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export function createUserRoutes(userController: UserController): Router {
  const router = Router();

  router.get('/me', authenticate, asyncHandler(userController.getMe));
  router.get('/:id', authenticate, asyncHandler(userController.getById));

  return router;
}
