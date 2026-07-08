import { z } from 'zod';
import { throwRequiredError } from '@/validations/auth.validation.js';

const locationEnum = z.enum(['remote', 'onsite', 'hybrid'], {
  error: (issue) =>
    issue.input === undefined
      ? 'Location is required'
      : 'Location must be remote, onsite, or hybrid',
});

const statusEnum = z.enum(
  ['Applied', 'Screening', 'Interview', 'Offer', 'Closed'],
  {
    message: 'Invalid pipeline status',
  },
);

const pastOrPresentDate = z
  .string({
    message: 'Applied Date is required',
  })
  .trim()
  .min(1, 'Applied date is required')
  .regex(
    /^\d{4}-\d{2}-\d{2}$/,
    'Applied date must be in YYYY-MM-DD format'
  )
  .refine(
    (val) => {
      const date = new Date(val);
      if (isNaN(date.getTime())) return false;

      const parts = val.split('-');
      
      const year = parseInt(parts[0] as string, 10);
      const month = parseInt(parts[1] as string, 10);
      const day = parseInt(parts[2] as string, 10);

      return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() + 1 === month &&
        date.getUTCDate() === day
      );
    },
    { message: 'Invalid date format or non-existent calendar date' }
  )
  .transform((val) => new Date(val))
  .pipe(
    z.date()
    .min(new Date('2010-01-01'), 'Applied date cannot be before 2010')
    .max(new Date(), 'Applied date cannot be in the future')
  );

const createApplicationSchema = z.object({
  body: z.object({
    company: z.string({ error: throwRequiredError('Company') }).trim().min(1, 'Company is required'),
    role: z.string({ error: throwRequiredError('Role') }).trim().min(1, 'Role is required'),
    location: locationEnum,
    status: statusEnum,
    appliedDate: pastOrPresentDate,
    nextFollowUpDate: z.coerce.date().optional(),
    salaryExpectation: z
      .number()
      .positive('Salary must be a positive number')
      .optional(),
    notes: z.string().optional(),
  }),
});

const updateApplicationSchema = z.object({
  body: createApplicationSchema.shape.body.partial(),
});

const getApplicationsQuerySchema = z.object({
  query: z.object({
    status: statusEnum.optional(),
    search: z.string().optional(),
    sort: z.literal('appliedDate').optional(),
    order: z.enum(['asc', 'desc']).optional(),
  }),
});

export {
  createApplicationSchema,
  updateApplicationSchema,
  getApplicationsQuerySchema,
};
