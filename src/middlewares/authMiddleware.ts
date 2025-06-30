import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '@/utils/auth';
import { AppError } from '@/types/error';
import { User } from '@/types/user.types';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const headers = req.headers;
  if (!headers.authorization || !headers.authorization.startsWith('Bearer ')) {
    throw new AppError('UNAUTHORIZED', 'Unauthorized');
  }
  const token = headers.authorization.split(' ')[1];
  if (!token) {
    throw new AppError('UNAUTHORIZED', 'Unauthorized');
  }

  const decodedUser = verifyToken(token);
  if (!decodedUser) {
    throw new AppError('UNAUTHORIZED', 'Unauthorized');
  }
  req.body.user = decodedUser as User;
  next();
};
