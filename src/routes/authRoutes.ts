import { Router } from 'express';

import type { AuthController } from '../controllers/authController.js';
import { validateBody } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { loginSchema, registerSchema } from '../validators/authValidators.js';

export function createAuthRoutes(authController: AuthController): Router {
  const router = Router();

  router.post(
    '/register',
    validateBody(registerSchema),
    asyncHandler(authController.register),
  );

  router.post('/login', validateBody(loginSchema), asyncHandler(authController.login));

  return router;
}
