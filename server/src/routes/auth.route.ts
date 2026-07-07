import { Router } from 'express';

/* request validation */
import { validateReq } from '@/middlewares/reqValidator.middleware.js';
import { signUpSchema, loginSchema } from '@/validations/auth.validation.js';
import isAuthenticated from '@/middlewares/auth.middleware.js';

/* controllers */
import {
  registerUser,
  login,
  getUserProfile,
} from '@/controllers/auth.controller.js';

const authRouter: Router = Router({ mergeParams: true });

// /api/auth/register
authRouter.post('/register', validateReq(signUpSchema), registerUser);

// /api/auth/login
authRouter.post('/login', validateReq(loginSchema), login);

// /api/auth/me
authRouter.get('/me', isAuthenticated, getUserProfile);

export default authRouter;
