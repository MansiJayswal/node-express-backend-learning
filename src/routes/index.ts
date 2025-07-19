import authRouter from './auth.route';
import todoRouter from './todo.routes';
import userRouter from './user.routes';
import { Router } from 'express';

const router = Router();

router.use('/users', userRouter);

router.use('/auth', authRouter);

router.use('/todos', todoRouter);

export default router;
