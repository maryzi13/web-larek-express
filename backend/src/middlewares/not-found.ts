
import { Request, Response, NextFunction } from 'express';
import { NotFoundError } from '../errors';

const notFound = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  next(new NotFoundError(`Маршрут ${req.method} ${req.originalUrl} не найден`));
};

export default notFound;
