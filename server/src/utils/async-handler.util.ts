import type { Request, Response, NextFunction, RequestHandler } from 'express';

/* const asyncHandler = (fn) => {
  return async (req, res, next) => {
    try {
      const result = await fn(req, res, next);
      return result;
    } catch (error) {
      next(error);
    }
  };
}; */

type AsyncFunction = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<any>;

const asyncHandler =
  (fn: AsyncFunction): RequestHandler =>
  (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
