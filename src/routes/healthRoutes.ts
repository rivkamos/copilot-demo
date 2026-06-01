import { Router } from 'express';

import type { HealthController } from '../controllers/healthController.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export function createHealthRoutes(healthController: HealthController): Router {
  const router = Router();

  router.get('/', asyncHandler(healthController.getHealth));

  return router;
}
