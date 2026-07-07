import { type ErrorRequestHandler, type RequestHandler } from 'express';
import createHttpError, { isHttpError } from 'http-errors';
import { ZodError } from 'zod';

import { getFailureRes } from '@/utils/response.util.js';

const notFoundHandler: RequestHandler = (req, res, next) => {
  return next(createHttpError.NotFound('Resource not found.'));
};

const mainErrHandler: ErrorRequestHandler = async (err, req, res, next) => {
  let { status = 500 } = err;
  let msg;
  let details: Record<string, string[]> | undefined;

  const isZodErr = err instanceof ZodError;
  const isErrFromHTTP = isHttpError(err);

  if (isZodErr) {
    status = 400;
    msg = 'Validation Failed';

    const validationErrors: Record<string, string[]> = {}

    err.issues.forEach((issue) => {
      const pathArray =
        issue.path.length > 1 &&
        ['body', 'query', 'params'].includes(String(issue.path[0]))
          ? issue.path.slice(1)
          : issue.path;

      const field = pathArray.join('.');
      if (!validationErrors[field]) validationErrors[field] = [];
      validationErrors[field].push(issue.message);

    });

    details = validationErrors;
  } else if (isErrFromHTTP) {
    status = err.statusCode;
    msg = err.message;
  } else {
    console.error(err);
    msg = err.message || "Something wen't wrong";
  }

  return res.status(status).json(getFailureRes(status, msg, details));
};

export { notFoundHandler, mainErrHandler };
