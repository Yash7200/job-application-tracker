import express, { type Express } from 'express';
import morgan from 'morgan';
import {
  mainErrHandler,
  notFoundHandler,
} from '@/middlewares/error.middleware.js';

import passport from '@/config/passport.config.js';

import indexRouter from '@/routes/index.route.js';

const app: Express = express();

/* Middleware Stack */
app.use(express.json());
app.use(morgan('dev'));
app.use(passport.initialize());

// router
app.use(indexRouter);

/* Error Handlers */
app.use(notFoundHandler);
app.use(mainErrHandler);

export default app;
