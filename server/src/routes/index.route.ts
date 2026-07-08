import { Router, type RequestHandler } from 'express';
import { getSuccessRes } from '@/utils/response.util.js';

/* routers */
import authRouter from '@/routes/auth.route.js';
import applicationRouter from '@/routes/application.route.js';

const indexRouter: Router = Router({ mergeParams: true });

const apiStatusHandler: RequestHandler = (req, res) => {
  return res.json(getSuccessRes('APIs are up & running.'));
}

indexRouter.all('/', apiStatusHandler);
indexRouter.all('/api/', apiStatusHandler);
indexRouter.use('/api/auth', authRouter);
indexRouter.use('/api/applications', applicationRouter);

export default indexRouter;
