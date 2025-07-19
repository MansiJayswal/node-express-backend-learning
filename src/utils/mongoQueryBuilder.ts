import { FilterQuery, SortOrder } from 'mongoose';
import { ITodo } from '@/models/mongo/todo.model';

interface QueryParams {
  search?: string;
  completed?: string;
  priority?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
  page?: string;
  limit?: string;
}

export const buildTodoQuery = (params: QueryParams, userId: string) => {
  const filter: FilterQuery<ITodo> = { userId };

  // Filtering
  if (params.completed !== undefined) {
    filter.completed = params.completed === 'true';
  }

  if (params.priority) {
    filter.priority = params.priority;
  }

  // Search
  if (params.search) {
    filter.$or = [
      { title: { $regex: params.search, $options: 'i' } },
      { description: { $regex: params.search, $options: 'i' } },
    ];
  }

  // Sorting

  let sort: { [key: string]: SortOrder } = {};
  if (params.sortBy) {
    const order = params.order === 'asc' ? 1 : -1;
    sort[params.sortBy] = order;
  } else {
    sort = { updatedAt: -1 }; // default
  }

  // Pagination
  const page = parseInt(params.page || '1', 10);
  const limit = parseInt(params.limit || '5', 10);
  const skip = (page - 1) * limit;

  return { filter, sort, skip, limit };
};
