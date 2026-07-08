import mongoose, { Document, Schema, type Types } from 'mongoose';

interface IApplication extends Document {
  company: string;
  role: string;
  location: 'remote' | 'onsite' | 'hybrid';
  status: 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Closed';
  appliedDate: Date;
  nextFollowUpDate?: Date;
  salaryExpectation?: number;
  notes?: string;
  userId: Types.ObjectId;
  isDeleted: boolean;
}

const applicationSchema = new Schema<IApplication>(
  {
    company: { type: String, required: true, trim: true, index: true },
    role: { type: String, required: true, trim: true },
    location: {
      type: String,
      enum: ['remote', 'onsite', 'hybrid'],
      required: true,
    },
    status: {
      type: String,
      enum: ['Applied', 'Screening', 'Interview', 'Offer', 'Closed'],
      default: 'Applied',
      required: true,
      index: true,
    },
    appliedDate: {
      type: Date,
      required: true,
      min: [new Date('2010-01-01'), 'Applied date cannot be before 2010'],
      validate: {
        validator: function (value: Date) {
          return value <= new Date();
        },
        message: 'Applied date cannot be in the future',
      },
      index: true
    },
    nextFollowUpDate: { type: Date },
    salaryExpectation: { type: Number, min: 0 },
    notes: { type: String, trim: true },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'user',
      required: true,
      index: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
      select: false,
      index: true,
    },
  },
  { timestamps: true },
);

const applicationModel = mongoose.model<IApplication>(
  'application',
  applicationSchema,
);

export type { IApplication };
export { applicationModel };
