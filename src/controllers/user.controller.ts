import { Request, Response } from 'express';
import {
  createUser,
  deleteUser,
  getRandomPosts,
  getUserById,
  getUsers,
  updateUser,
} from '@/repositories/mongoUser.repository';
import sendResponse from '@/utils/responseHandler';
import { AppError } from '@/types/error';
import path from 'path';
import { deleteLocalFile } from '@/utils/deleteLocalFile';
import cloudinary from '@/config/cloudinary';
import { parseQueryParams } from '@/utils/queryParser';
import { hashPassword } from '@/utils/auth';
import { getSearchUsers } from '@/models/user.model';

const getAll = async (req: Request, res: Response) => {
  const users = await getUsers();
  sendResponse(res, 'SUCCESS', { message: 'Users retrieved successfully', data: users });
};

const getById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await getUserById(String(id));

  if (!user || (Array.isArray(user) && user.length === 0)) {
    throw new AppError('NOT_FOUND', `User with id ${id} does not exist`);
  }

  sendResponse(res, 'SUCCESS', { message: 'User retrieved successfully', data: user });
};

const createOne = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const hashedPassword = await hashPassword(password);
  const createdUser = await createUser({ name, email, password: hashedPassword });
  sendResponse(res, 'SUCCESS', {
    message: 'User created successfully',
    data: createdUser,
  });
};

const updateOne = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, password } = req.body;

  // if (!name || !email || !password) {
  //   throw new AppError(
  //     'BAD_REQUEST',
  //     'Missing required fields: name , email or password'
  //   );
  // }

  const updatedUser = await updateUser(String(id), { name, email, password });
  sendResponse(res, 'SUCCESS', {
    message: 'User updated successfully',
    data: updatedUser,
  });
};

const deleteOne = async (req: Request, res: Response) => {
  const { id } = req.params;

  const existingUser = await getUserById(String(id));

  if (!existingUser || (Array.isArray(existingUser) && existingUser.length === 0)) {
    throw new AppError('NOT_FOUND', `User with id ${id} does not exist`);
  }

  await deleteUser(String(id));
  sendResponse(res, 'NO_CONTENT', { message: 'User deleted successfully' });
};

const uploadAndCloudinary = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return sendResponse(res, 'BAD_REQUEST', { message: 'No file uploaded.' });
    }

    const localFilePath = path.join(
      import.meta.dirname,
      '../../uploads',
      req.file.filename
    );

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(localFilePath, {
      folder: 'uploads', // folder name in cloudinary
      resource_type: 'auto', // handles images, videos, etc.
    });

    // Delete local file
    deleteLocalFile(localFilePath);

    return sendResponse(res, 'SUCCESS', {
      message: 'File uploaded successfully',
      data: result.secure_url,
    });
  } catch (error) {
    return sendResponse(res, 'INTERNAL_SERVER_ERROR', {
      message: 'Upload failed',
      errors: { error },
    });
  }
};

const searchUsers = async (req: Request, res: Response) => {
  const options = parseQueryParams(req.query);
  console.log('options', options);
  const users = await getSearchUsers(options);
  sendResponse(res, 'SUCCESS', { message: 'Users retrieved successfully', data: users });
};

const getPosts = async (req: Request, res: Response) => {
  const posts = await getRandomPosts();
  if (!posts || posts.length === 0) {
    throw new AppError('NOT_FOUND', 'No posts found');
  }
  sendResponse(res, 'SUCCESS', { message: 'Posts retrieved successfully', data: posts });
};

const greet = async (req: Request, res: Response) => {
  const name2 = req.query.name || 'Guest';
  const name = name2.toString();
  const t = req.t; // injected by i18next middleware
  sendResponse(res, 'SUCCESS', { message: t('labels.greeting', { name, ns: 'users' }) });
};

export const userController = {
  getAll,
  getById,
  createOne,
  updateOne,
  deleteOne,
  uploadAndCloudinary,
  searchUsers,
  getPosts,
  greet,
};
