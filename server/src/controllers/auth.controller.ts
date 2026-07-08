import type { RequestHandler } from 'express';
import type { Types } from 'mongoose';

import APP_CONFIG from '@/config/app.config.js';
import { userModel } from '@/models/user.model.js';
import asyncHandler from '@/utils/async-handler.util.js';
import { getSuccessRes } from '@/utils/response.util.js';
import createHttpError from 'http-errors';

import jwt from 'jsonwebtoken';

interface ITokenPayload {
  id: string | Types.ObjectId;
  name?: string;
  email?: string;
}

const generateTokens = (payload: ITokenPayload) => {
  return jwt.sign(payload, APP_CONFIG.JWT_SECRET, { expiresIn: '3h' });
};

const registerUser: RequestHandler = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  const isEmailInUse = await userModel.findOne({ email, isDeleted: false }).lean();
  if (isEmailInUse)
    throw createHttpError.Conflict('Email is already registered');

  const user = await userModel.create({ name, email, password });

  const token = generateTokens({
    id: user._id,
    name: user.name,
    email: user.email
  });

  return res.json(
    getSuccessRes('User registered successfully', {
      token,
    }),
  );
});

const login: RequestHandler = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email, isDeleted: false }).select('+password');
  if (!user) throw createHttpError.NotFound('User does not exist');

  const hasValidPassword = await user.comparePassword(password);
  if (!hasValidPassword) throw createHttpError.Unauthorized('Invalid Password');

  const payload: ITokenPayload = {
    id: user._id,
    name: user.name,
    email: user.email,
  };

  const token = generateTokens(payload);

  return res.json(
    getSuccessRes('Login successful', {
      token,
    }),
  );
});

const getUserProfile: RequestHandler = asyncHandler(async (req, res) => {
  const user:any = req.user;
  const excludedFields = ["createdAt", "updatedAt", "__v", "_id"];
  excludedFields.forEach((field) => delete user[field]);
  
  return res.status(200).json(
    getSuccessRes("User profile retrieved successfully", { user })
  );
});

export type { ITokenPayload };
export { registerUser, login, getUserProfile };
