import { Router } from 'express';
import { validateReq } from '@/middlewares/reqValidator.middleware.js';
import isAuthenticated from '@/middlewares/auth.middleware.js';

import {
  createApplicationSchema,
  updateApplicationSchema,
  getApplicationsQuerySchema,
} from '@/validations/application.validation.js';

import {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
  getApplicationStats,
} from '@/controllers/application.controller.js';

const applicationRouter: Router = Router({ mergeParams: true });

// /api/applications
applicationRouter.get(
  '/',
  validateReq(getApplicationsQuerySchema),
  isAuthenticated,
  getApplications,
);

// /api/applications
applicationRouter.post(
  '/',
  validateReq(createApplicationSchema),
  isAuthenticated,
  createApplication,
);

// /api/applications/:id
applicationRouter.put(
  '/:id',
  validateReq(updateApplicationSchema),
  isAuthenticated,
  updateApplication,
);

// /api/applications/:id
applicationRouter.delete('/:id', isAuthenticated, deleteApplication);

// /api/applications/stats
applicationRouter.get('/stats', isAuthenticated, getApplicationStats);

export default applicationRouter;
