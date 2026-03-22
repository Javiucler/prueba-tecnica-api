import { z } from 'zod';
import { zObjectId } from './common.js';

export const CreateTaskSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().max(500).optional(),
  responsible: zObjectId().optional(),
  status: z.enum(['todo', 'in-progress', 'completed']).default('todo')
});

export const UpdateTaskSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().optional(),
  status: z.enum(['todo', 'in-progress', 'completed']).optional(),
  responsible: zObjectId().optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: "At least one field must be provided for update"
});

