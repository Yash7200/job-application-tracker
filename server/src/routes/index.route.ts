import { Router, type RequestHandler } from 'express';
import { getSuccessRes } from '@/utils/response.util.js';
import authRouter from './auth.route.js';

const indexRouter: Router = Router({ mergeParams: true });

const apiStatusHandler: RequestHandler = (req, res) => {
  return res.json(getSuccessRes('APIs are up & running.'));
}

indexRouter.all('/', apiStatusHandler);
indexRouter.all('/api/', apiStatusHandler);
indexRouter.use('/api/auth', authRouter);


export default indexRouter;
