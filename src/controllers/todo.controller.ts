import {
  getAllTodosByUser,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
} from '@/repositories/mongoTodo.repository';
import sendResponse from '@/utils/responseHandler';
import { Request, Response } from 'express';

const getAll = async (req: Request, res: Response) => {
  const userId = req.body.user.id;
  const todos = await getAllTodosByUser(userId, req.query);
  return sendResponse(res, 'SUCCESS', {
    message: 'Todos fetched successfully',
    data: todos,
  });
};

const getById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await getTodoById(id);
  if (!todo) {
    return sendResponse(res, 'NOT_FOUND', { message: 'Todo not found' });
  }
  return sendResponse(res, 'SUCCESS', {
    message: 'Todo fetched successfully',
    data: todo,
  });
};

const createOne = async (req: Request, res: Response) => {
  const { title, description, priority, completed } = req.body;

  const userId = req.body.user.id;
  const todo = await createTodo({ title, description, priority, completed, userId });
  return sendResponse(res, 'SUCCESS', {
    message: 'Todo created successfully',
    data: todo,
  });
};

const updateOne = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, priority, completed } = req.body;
  const userId = req.body.user.id;
  const isTodoExists = await getTodoById(id);
  if (!isTodoExists) {
    return sendResponse(res, 'NOT_FOUND', { message: 'Todo not found' });
  }
  const todo = await updateTodo(id, { title, description, priority, completed, userId });
  return sendResponse(res, 'SUCCESS', {
    message: 'Todo updated successfully',
    data: todo,
  });
};

const deleteOne = async (req: Request, res: Response) => {
  const { id } = req.params;
  const isTodoExists = await getTodoById(id);
  if (!isTodoExists) {
    return sendResponse(res, 'NOT_FOUND', { message: 'Todo not found' });
  }
  const todo = await deleteTodo(id);
  return sendResponse(res, 'SUCCESS', { message: 'Todo deleted successfully' });
};

export default { getAll, getById, createOne, updateOne, deleteOne };
