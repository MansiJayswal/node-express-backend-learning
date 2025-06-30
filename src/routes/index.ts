import authRouter from './auth.route';
import userRouter from './user.routes';
import { Router } from 'express';

const router = Router();

router.use('/users', userRouter);

router.use('/auth', authRouter);

export default router;
