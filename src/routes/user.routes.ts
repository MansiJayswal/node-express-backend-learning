import { createUsersTable } from '@/config/initDb';
import { Router } from 'express';
import { userController } from '@/controllers/user.controller';
import requestHandler from '@/utils/requestHandler';
import upload from '@/utils/fileUpload';

createUsersTable();

const userRouter = Router();

userRouter.get('/', requestHandler(userController.getAll));

userRouter.get('/:id', requestHandler(userController.getById));

userRouter.post('/', requestHandler(userController.createOne));

userRouter.put('/:id', requestHandler(userController.updateOne));

userRouter.delete('/:id', requestHandler(userController.deleteOne));

// the name given inside upload.single function has to be the same you get from api payload as a key
userRouter.post(
  '/upload',
  upload.single('image'),
  requestHandler(userController.uploadAndCloudinary)
);

export default userRouter;
