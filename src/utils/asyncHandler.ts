import type { NextFunction, Request, Response } from 'express';

type RequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => void | Promise<void>;

export function asyncHandler(fn: RequestHandler) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const result = fn(req, res, next);
      if (result instanceof Promise) {
        void result.catch(next);
      }
    } catch (error) {
      next(error);
    }
  };
}
