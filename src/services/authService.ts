import type { UserRepository } from '../models/userRepository.js';
import { toPublicUser, type PublicUser } from '../models/user.js';
import { AppError } from '../utils/AppError.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { signAccessToken } from '../utils/token.js';
import type { LoginInput, RegisterInput } from '../validators/authValidators.js';

export interface AuthResult {
  user: PublicUser;
  accessToken: string;
}

export class AuthService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new AppError('Email already registered', 409);
    }

    const passwordHash = await hashPassword(input.password);
    const user = await this.userRepository.create(input, passwordHash);
    const accessToken = signAccessToken({ sub: user.id, email: user.email });

    return {
      user: toPublicUser(user),
      accessToken,
    };
  }

  async login(input: LoginInput): Promise<AuthResult> {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const isValid = await verifyPassword(input.password, user.passwordHash);
    if (!isValid) {
      throw new AppError('Invalid email or password', 401);
    }

    const accessToken = signAccessToken({ sub: user.id, email: user.email });

    return {
      user: toPublicUser(user),
      accessToken,
    };
  }
}
