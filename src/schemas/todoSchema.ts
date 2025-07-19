import { z } from 'zod';

export const todoSchema = z.object({
  title: z
    .string({ required_error: 'TODO title is required' })
    .nonempty('TODO title cannot be empty'),
  description: z
    .string({ required_error: 'TODO description is required' })
    .nonempty('TODO description cannot be empty'),
  completed: z.boolean().default(false),
  priority: z.enum(['low', 'medium', 'high']).default('low'),
});

export type Todo = z.infer<typeof todoSchema>;
