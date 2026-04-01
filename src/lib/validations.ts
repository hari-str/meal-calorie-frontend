import { z } from 'zod';

export const registerSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const calorieLookupSchema = z.object({
  dish_name: z.string().min(1, 'Dish name is required'),
  servings: z.number().positive('Servings must be greater than 0'),
});

export type RegisterType = z.infer<typeof registerSchema>;
export type LoginType = z.infer<typeof loginSchema>;
export type CalorieLookupInput = z.infer<typeof calorieLookupSchema>;
