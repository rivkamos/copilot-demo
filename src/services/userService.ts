import type { UserRepository } from '../models/userRepository.js';
import { toPublicUser, type PublicUser } from '../models/user.js';
import { AppError } from '../utils/AppError.js';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getById(userId: string): Promise<PublicUser> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return toPublicUser(user);
  }
}
