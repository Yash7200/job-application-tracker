import mongoose, { Document, Schema } from 'mongoose';
import { hashPassword, isPasswordMatched } from '@/utils/bcrypt.utils.js';
import type { NextFunction } from 'express';

interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // Optional due to removed in response
  isDeleted: boolean;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
    index: true,
  },
  password: { type: String, required: true, select: false },
  isDeleted: {
    type: Boolean,
    default: false,
    select: false,
  },
});

userSchema.pre<IUser>('save', async function () {
  if (!this.isModified('password')) return;

  this.password = await hashPassword(this.password as string);
});

userSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  if (!this.password) return false;
  return isPasswordMatched(candidatePassword, this.password);
};

const userModel = mongoose.model<IUser>('user', userSchema);

export type { IUser };
export { userSchema, userModel };
