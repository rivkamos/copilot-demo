import jwt, { type SignOptions } from 'jsonwebtoken';

import { config } from '../config/index.js';
import { AppError } from './AppError.js';

export interface TokenPayload {
  sub: string;
  email: string;
}

export function signAccessToken(payload: TokenPayload): string {
  const options: SignOptions = {
    expiresIn: config.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  };
  return jwt.sign(payload, config.JWT_SECRET, options);
}

export function verifyAccessToken(token: string): TokenPayload {
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    if (typeof decoded !== 'object') {
      throw new AppError('Invalid token', 401);
    }
    const { sub, email } = decoded as TokenPayload;
    if (!sub || !email) {
      throw new AppError('Invalid token payload', 401);
    }
    return { sub, email };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError('Invalid or expired token', 401);
  }
}
