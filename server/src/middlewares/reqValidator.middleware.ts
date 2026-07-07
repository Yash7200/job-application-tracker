import type { Request, Response, NextFunction, RequestHandler } from 'express';
import type { ZodType } from 'zod';
import asyncHandler from '@/utils/async-handler.util.js';

interface ValidationShape {
  body?: any;
  query?: any;
  params?: any;
}

const validateReq = (schema: ZodType<ValidationShape>): RequestHandler =>
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const validatedData = await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    console.log(validatedData);

    if(validatedData.body) req.body = validatedData.body;
    if(validatedData.query) req.query = validatedData.query;
    if(validatedData.params) req.params = validatedData.params;

    next();
  });

export { validateReq }
