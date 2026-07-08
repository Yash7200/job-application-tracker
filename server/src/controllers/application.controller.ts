import type { RequestHandler } from 'express';

import mongoose from 'mongoose';
import createHttpError from 'http-errors';
import asyncHandler from '@/utils/async-handler.util.js';
import { getSuccessRes } from '@/utils/response.util.js';
import { applicationModel } from '@/models/application.model.js';
import type { ITokenPayload } from '@/controllers/auth.controller.js';

const createApplication: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.user as ITokenPayload;
  const { company, role, appliedDate } = req.body;

  const existingApp = await applicationModel
    .findOne({
      userId: id,
      company: { $regex: new RegExp(`^${company}$`, 'i') },
      role: { $regex: new RegExp(`^${role}$`, 'i') },
      isDeleted: false,
    })
    .sort({ appliedDate: -1 });

  if (existingApp) {
    if (existingApp.status !== 'Closed') {
      throw createHttpError.Conflict(
        `You already have active job application for ${role} at ${company} company`,
      );
    }

    const oneMonthLater = new Date(existingApp.appliedDate);
    oneMonthLater.setMonth(oneMonthLater.getMonth() + 1);

    const newAppliedDate = new Date(appliedDate);

    if (newAppliedDate < oneMonthLater) {
      throw createHttpError.Conflict(
        'You must wait at least 1 month after your previous application date to reapply for this role.',
      );
    }
  }

  const application = await applicationModel.create({
    ...req.body,
    userId: id,
  });

  return res.json(
    getSuccessRes('Job Application created successfully', { application }),
  );
});

const getApplications: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.user as ITokenPayload;
  const { status, search, sort, order } = req.query as Record<string, string>;

  const queryFilter: any = {
    userId: id,
    isDeleted: false,
  };

  if (status) queryFilter.status = status;

  if (search) {
    queryFilter.$or = [
      { company: { $regex: search, $options: 'i' } },
      { role: { $regex: search, $options: 'i' } },
    ];
  }

  const sortOptions: any = {};
  if (sort === 'appliedDate') {
    sortOptions.appliedDate = order === 'asc' ? 1 : -1;
  } else {
    sortOptions.createdAt = -1;
  }

  const applications = await applicationModel
    .find(queryFilter)
    .sort(sortOptions)
    .lean();

  return res.json(
    getSuccessRes('Applications retrieved successfully', { applications }),
  );
});

const updateApplication: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.params as { id: string };
  const userId = (req.user as ITokenPayload).id;

  const existingApp = await applicationModel
    .findOne({ _id: id, isDeleted: false })
    .lean();

  if (!existingApp)
    throw createHttpError.NotFound('Job Application does not exist');

  if (`${existingApp.userId}` !== `${userId}`) {
    throw createHttpError.Forbidden(
      'You do not have permission to modify this application',
    );
  }

  const updatedApplication = await applicationModel.findByIdAndUpdate(
    id,
    req.body,
    { new: true, runValidators: true },
  );

  return res.json(
    getSuccessRes('Application updated successfully', {
      application: updatedApplication,
    }),
  );
});

const deleteApplication: RequestHandler = asyncHandler(async (req, res) => {
  const { id } = req.params as { id: string };
  const userId = (req.user as ITokenPayload).id;

  const existingApp = await applicationModel
    .findOne({ _id: id, isDeleted: false })
    .lean();

  if (!existingApp) {
    throw createHttpError.NotFound(
      'Job Application not found or already deleted',
    );
  }

  if (`${existingApp.userId}` !== `${userId}`) {
    throw createHttpError.Forbidden(
      'You do not have permission to delete this application',
    );
  }

  await applicationModel.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true },
  );

  return res.json(getSuccessRes('Job Application deleted successfully'));
});

const getApplicationStats: RequestHandler = asyncHandler(async (req, res) => {
  const userId = (req.user as ITokenPayload).id;

  const stats = await applicationModel.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        isDeleted: false,
      },
    },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        status: '$_id',
        count: 1,
        _id: 0,
      },
    },
  ]);

  let totalApplications = 0;
  let responsesReceived = 0;

  const statusCounts = {
    Applied: 0,
    Screening: 0,
    Interview: 0,
    Offer: 0,
    Closed: 0,
  };

  stats.forEach((stat) => {
    statusCounts[stat.status as keyof typeof statusCounts] = stat.count;
    totalApplications += stat.count;

    if (stat.status !== 'Applied') {
      responsesReceived += stat.count;
    }
  });

  const responseRate =
    totalApplications > 0
      ? Number(((responsesReceived / totalApplications) * 100).toFixed(1))
      : 0;

  return res.json(
    getSuccessRes('Application statistics retrieved successfully', {
      totalApplications,
      responseRate,
      statusCounts,
    })
  );
});

export {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication,
  getApplicationStats
};
