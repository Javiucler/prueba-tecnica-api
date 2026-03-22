import { z } from 'zod';

// Validates MongoDB ObjectId
export const IdParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format'),
});
export const zObjectId = () =>
  z.string().regex(/^[0-9a-fA-F]{24}$/, {
    message: 'Invalid ObjectId',
  });

export const emailSchema = z.string().email('Invalid email format').toLowerCase();
export const passwordSchema = z.string().min(6, 'Password must be at least 6 characters').max(64, 'Password must be less than 64 characters');
