import { envConfig } from '@/config/env';
import { User } from '@/types/user.types';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const hashPassword = (password: string) => {
  return bcrypt.hash(password, 10);
};

export const comparePassword = (password: string, hashedPassword: string) => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (user: User) => {
  const token = jwt.sign({ id: user.id, email: user.email }, envConfig.JWT_SECRET, {
    expiresIn: '1h',
  });
  return token;
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, envConfig.JWT_SECRET);
};
