import db from '@/config/connectDb';
import prisma from '@/config/prismaClient';
import { Post, User } from '@/types/user.types';
import { axiosInstance } from '@/utils/axiosInstance';
import { QueryOptions } from '@/utils/queryParser';
import { buildUserQuery } from '@/utils/sqlBuilder';

export const getUsers = async () => {
  try {
    const users = await prisma.user.findMany();
    return users;
  } catch (error) {
    console.error('Error in getUsers:', error);
    throw error;
  }
};

export const getUserByEmail = async (email: string) => {
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return (rows as User[])[0];
  } catch (error) {
    console.error('Error in getUserByEmail:', error);
    throw error;
  }
};

export const getUserById = async (id: number) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: id } });
    return user;
  } catch (error) {
    console.error('Error in getUserById:', error);
    throw error;
  }
};

export const createUser = async (user: Omit<User, 'id'>) => {
  try {
    const createdUser = await prisma.user.create({
      data: { email: user.email, password: user.password, name: user.name },
    });
    return createdUser;
  } catch (error) {
    console.error('Error in createUser:', error);
    throw error;
  }
};

export const updateUser = async (id: number, user: User) => {
  try {
    const result = await prisma.user.update({
      where: { id: id },
      data: { email: user.email, password: user.password, name: user.name },
    });
    return result;
  } catch (error) {
    console.error('Error in updateUser:', error);
    throw error;
  }
};

export const deleteUser = async (id: number) => {
  try {
    const result = await prisma.user.delete({ where: { id: id } });
    return result;
  } catch (error) {
    console.error('Error in deleteUser:', error);
    throw error;
  }
};

export const getSearchUsers = async (options: QueryOptions) => {
  const { sql, params } = buildUserQuery(options);
  console.log('sql', sql);
  console.log('params', params);
  const [rows] = await db.query(sql, params);
  return rows;
};

export const getRandomPosts = async () => {
  const response = await axiosInstance.get('/posts');
  return response.data as Post[];
};
