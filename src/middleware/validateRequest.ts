import { NextFunction, Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { badRequest } from '../utils/apiError';

export const validateRequest = (req: Request, _res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = errors.array().map((error) => ({
      field: error.param,
      message: error.msg,
    }));
    return next(badRequest('Validation failed', formatted));
  }
  return next();
};
