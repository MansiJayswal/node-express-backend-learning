import { Todo, ITodo } from '@/models/mongo/todo.model';
import { buildTodoQuery } from '@/utils/mongoQueryBuilder';

export const getAllTodosByUser = async (userId: string, query: any) => {
  const { filter, sort, skip, limit } = buildTodoQuery(query, userId);

  const todos = await Todo.find({ userId, ...filter })
    .sort(sort)
    .skip(skip)
    .limit(limit);

  const total = await Todo.countDocuments(filter);

  return {
    todos,
    pagination: {
      total,
      page: Math.floor(skip / limit) + 1,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getTodoById = async (id: string) => {
  return await Todo.findById(id);
};

export const createTodo = async (todoData: ITodo) => {
  return await Todo.create(todoData);
};

export const updateTodo = async (id: string, updateData: Partial<ITodo>) => {
  return await Todo.findByIdAndUpdate(id, updateData, { new: true });
};

export const deleteTodo = async (id: string) => {
  return await Todo.findByIdAndDelete(id);
};
