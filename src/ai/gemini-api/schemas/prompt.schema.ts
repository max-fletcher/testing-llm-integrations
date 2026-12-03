import { z } from 'zod';

export const generateSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'Prompt cannot be empty')
    .max(10000, 'Prompt cannot exceed 10000 characters'),
});

export type GenerateDto = z.infer<typeof generateSchema>;
