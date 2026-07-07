import { z } from 'zod';

/* const Password = z
  .string()
  .refine((val) => val.length > 0, { error: "Password must not be empty", abort: true })
  .refine((val) => val.length >= 8, { error: "Password must be at least 8 characters" })
  .refine((val) => val.length <= 12, { error: "Password must be at most 12 characters" })
  .refine((val) => /[a-z]/.test(val), { error: "Password must include at least 1 lowercase letter" })
  .refine((val) => /[A-Z]/.test(val), { error: "Password must include at least 1 uppercase letter" })
  .refine((val) => /[0-9]/.test(val), { error: "Password must include at least 1 number" })
  .refine((val) => /[^A-Za-z0-9]/.test(val), {
    error: "Password must include at least 1 special character",
  });
*/

const throwRequiredError = (field: string) => (issue: any) =>
  issue.input === undefined ? `${field} is required` : undefined;

const passwordSchema = z
  .string({ error: throwRequiredError('Password') })
  .min(8, 'Password must be at least 8 characters')
  .max(12, 'Password must not exceed 12 characters')
  .regex(/[a-z]/, 'Password must contain at least 1 lowercase letter')
  .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
  .regex(/[0-9]/, 'Password must contain at least 1 number')
  .regex(
    /[^a-zA-Z0-9]/,
    'Password must contain at least 1 special character',
  );

const emailSchema = z.string({
  error: (issue) =>
    issue.input === undefined ? "email is required" : "Invalid email address",
});

const userNameSchema = z
  .string({ error: throwRequiredError('Name') })
  .nonempty('Name is required')
  .trim()
  .min(5, 'Name must be at least 5 characters')
  .max(15, 'Name must not exceed 15 characters');

const signUpSchema = z.object({
  body: z.object({
    name: userNameSchema,
    email: emailSchema,
    password: passwordSchema,
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: emailSchema,
    password: passwordSchema,
  }),
});

export { signUpSchema, loginSchema };
