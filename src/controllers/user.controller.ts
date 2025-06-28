import { Request, Response } from 'express';
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from '@/models/user.model';
import sendResponse from '@/utils/responseHandler';
import { AppError } from '@/types/error';

const getAll = async (req: Request, res: Response) => {
  const users = await getUsers();
  sendResponse(res, 'SUCCESS', { message: 'Users retrieved successfully', data: users });
};

const getById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await getUserById(Number(id));

  if (!user || (Array.isArray(user) && user.length === 0)) {
    throw new AppError('NOT_FOUND', `User with id ${id} does not exist`);
  }

  sendResponse(res, 'SUCCESS', { message: 'User retrieved successfully', data: user });
};

const createOne = async (req: Request, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    throw new AppError('BAD_REQUEST', 'Missing required fields: name and email');
  }

  const createdUser = await createUser({ name, email });
  sendResponse(res, 'CREATED', {
    message: 'User created successfully',
    data: createdUser,
  });
};

const updateOne = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email } = req.body;

  if (!name || !email) {
    throw new AppError('BAD_REQUEST', 'Missing required fields: name and email');
  }

  const updatedUser = await updateUser(Number(id), { name, email });
  sendResponse(res, 'SUCCESS', {
    message: 'User updated successfully',
    data: updatedUser,
  });
};

const deleteOne = async (req: Request, res: Response) => {
  const { id } = req.params;

  const existingUser = await getUserById(Number(id));

  if (!existingUser || (Array.isArray(existingUser) && existingUser.length === 0)) {
    throw new AppError('NOT_FOUND', `User with id ${id} does not exist`);
  }

  await deleteUser(Number(id));
  sendResponse(res, 'NO_CONTENT', { message: 'User deleted successfully' });
};

export const userController = { getAll, getById, createOne, updateOne, deleteOne };
