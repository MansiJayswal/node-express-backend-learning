import { createUsersTable } from '@/config/initDb';
import { Router } from 'express';
import { userController } from '@/controllers/user.controller';
import requestHandler from '@/utils/requestHandler';
import upload from '@/utils/fileUpload';
import { authMiddleware } from '@/middlewares/authMiddleware';
import { validate } from '@/middlewares/validate';
import { userSchema } from '@/schemas/userSchema';

// createUsersTable();

const userRouter = Router();

userRouter.get('/greet', requestHandler(userController.greet));

userRouter.get('/', requestHandler(userController.getAll));

userRouter.get('/search', requestHandler(userController.searchUsers));

userRouter.get('/random-posts', requestHandler(userController.getPosts));

userRouter.get('/:id', requestHandler(userController.getById));

userRouter.post('/', validate(userSchema), requestHandler(userController.createOne));

userRouter.patch('/:id', authMiddleware, requestHandler(userController.updateOne));

userRouter.delete('/:id', authMiddleware, requestHandler(userController.deleteOne));

// the name given inside upload.single function has to be the same you get from api payload as a key
userRouter.post(
  '/upload',
  upload.single('image'),
  requestHandler(userController.uploadAndCloudinary)
);

export default userRouter;
