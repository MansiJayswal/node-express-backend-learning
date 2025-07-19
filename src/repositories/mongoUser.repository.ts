import { IUser, User } from '@/models/mongo/user.model';
import { Post } from '@/types/user.types';
import { axiosInstance } from '@/utils/axiosInstance';

export const getUsers = async () => {
  try {
    const users = await User.find();
    return users;
  } catch (error) {
    console.error('Error in getUsers:', error);
    throw error;
  }
};

export const getUserByEmail = async (email: string) => {
  try {
    const user = await User.findOne({ email });
    return user;
  } catch (error) {
    console.error('Error in getUserByEmail:', error);
    throw error;
  }
};

export const getUserById = async (id: string) => {
  try {
    const user = await User.findOne({ _id: id });
    return user;
  } catch (error) {
    console.error('Error in getUserById:', error);
    throw error;
  }
};

export const createUser = async (user: IUser) => {
  try {
    const newUser = await User.create(user);
    return newUser;
  } catch (error) {
    console.error('Error in createUser:', error);
    throw error;
  }
};

export const updateUser = async (id: string, user: Partial<IUser>) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(id, user, { new: true });
    return updatedUser;
  } catch (error) {
    console.error('Error in updateUser:', error);
    throw error;
  }
};

export const deleteUser = async (id: string) => {
  try {
    const deletedUser = await User.findByIdAndDelete(id);
    return deletedUser;
  } catch (error) {
    console.error('Error in deleteUser:', error);
    throw error;
  }
};

export const getRandomPosts = async () => {
  const response = await axiosInstance.get('/posts');
  return response.data as Post[];
};
