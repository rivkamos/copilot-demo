import type { Response } from 'express';

import type { AuthenticatedRequest } from '../middleware/authMiddleware.js';
import type { UserService } from '../services/userService.js';
import { AppError } from '../utils/AppError.js';

export class UserController {
  constructor(private readonly userService: UserService) {}

  getMe = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError('Authentication required', 401);
    }

    const user = await this.userService.getById(req.user.id);
    res.status(200).json({
      success: true,
      data: { user },
    });
  };

  getById = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    if (typeof id !== 'string') {
      throw new AppError('Invalid user id', 400);
    }
    const user = await this.userService.getById(id);
    res.status(200).json({
      success: true,
      data: { user },
    });
  };
}
