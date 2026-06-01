import type { Request, Response } from 'express';

import { config } from '../config/index.js';
import type { HealthService } from '../services/healthService.js';

export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  getHealth = (_req: Request, res: Response): void => {
    const status = this.healthService.getStatus(config.NODE_ENV);
    res.status(200).json({
      success: true,
      data: status,
    });
  };
}
