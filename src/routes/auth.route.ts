import { authController } from '@/controllers/auth.controller';
import requestHandler from '@/utils/requestHandler';
import { Router } from 'express';

const authRouter = Router();

authRouter.post('/register', requestHandler(authController.register));

authRouter.post('/login', requestHandler(authController.login));

export default authRouter;
