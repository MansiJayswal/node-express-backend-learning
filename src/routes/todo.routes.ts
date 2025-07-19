import todoController from '@/controllers/todo.controller';
import { authMiddleware } from '@/middlewares/authMiddleware';
import { validate } from '@/middlewares/validate';
import { todoSchema } from '@/schemas/todoSchema';
import requestHandler from '@/utils/requestHandler';
import { Router } from 'express';

const todoRouter = Router();

todoRouter.get('/', authMiddleware, requestHandler(todoController.getAll));

todoRouter.get('/:id', authMiddleware, requestHandler(todoController.getById));

todoRouter.post(
  '/',
  authMiddleware,
  validate(todoSchema),
  requestHandler(todoController.createOne)
);

todoRouter.patch('/:id', authMiddleware, requestHandler(todoController.updateOne));

todoRouter.delete('/:id', authMiddleware, requestHandler(todoController.deleteOne));

export default todoRouter;
