import { z } from 'zod';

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

const applicationSchema = z.object({
  company: z.string({ message: 'Company name is required' }).trim().min(1, 'Company name is required'),
  role: z.string({ message: 'Role is required' }).trim().min(1, 'Role is required'),
  location: locationEnum,
  status: statusEnum,
  
  appliedDate: z
    .string({ message: 'Applied Date is required' })
    .trim()
    .min(1, 'Applied date is required')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Applied date must be in YYYY-MM-DD format')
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
    .refine((val) => new Date(val) >= new Date('2010-01-01'), {
      message: 'Applied date cannot be before 2010',
    })
    .refine(
      (val) => {
        const date = new Date(val);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date <= today;
      },
      { message: 'Applied date cannot be in the future' }
    ),
    
  nextFollowUpDate: z.string().optional(),
});

export { applicationSchema }
