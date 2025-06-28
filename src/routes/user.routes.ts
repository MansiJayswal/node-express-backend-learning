import { createUsersTable } from '@/config/initDb';
import { Router } from 'express';
import { userController } from '@/controllers/user.controller';
import requestHandler from '@/utils/requestHandler';

createUsersTable();

const userRouter = Router();

userRouter.get('/', requestHandler(userController.getAll));

userRouter.get('/:id', requestHandler(userController.getById));

userRouter.post('/', requestHandler(userController.createOne));

userRouter.put('/:id', requestHandler(userController.updateOne));

userRouter.delete('/:id', requestHandler(userController.deleteOne));

export default userRouter;
