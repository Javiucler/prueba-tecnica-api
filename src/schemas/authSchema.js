import { z } from 'zod';
import { emailSchema, passwordSchema } from './common.js';

export const SignupSchema = z.object({
  name: z.string().min(2),
  email: emailSchema,
  password: passwordSchema
});

export const LoginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
