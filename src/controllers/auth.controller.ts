import { createUser, getUserByEmail } from '@/repositories/mongoUser.repository';
import { AppError } from '@/types/error';
import { comparePassword, generateToken, hashPassword } from '@/utils/auth';
import sendResponse from '@/utils/responseHandler';
import { Request, Response } from 'express';

const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    throw new AppError(
      'BAD_REQUEST',
      'Missing required fields: name , email or password'
    );
  }
  const isUserExists = await getUserByEmail(email);
  if (isUserExists) {
    throw new AppError('BAD_REQUEST', 'User already exists');
  }
  const hashedPassword = await hashPassword(password);
  const user = await createUser({ name, email, password: hashedPassword });

  return sendResponse(res, 'CREATED', {
    message: 'User created successfully',
    data: user,
  });
};

const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new AppError('BAD_REQUEST', 'Missing required fields: email and password');
  }

  const user = await getUserByEmail(email);
  if (!user) {
    throw new AppError('NOT_FOUND', 'Invalid credentials');
  }

  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw new AppError('UNAUTHORIZED', 'Invalid credentials');
  }

  const token = generateToken(user);

  return sendResponse(res, 'SUCCESS', {
    message: 'User logged in successfully',
    data: { token },
  });
};

export const authController = { register, login };
