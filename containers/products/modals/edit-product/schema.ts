import { z } from 'zod';

export const editSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  category: z.enum(['Electronics', 'Furniture', 'Apparel'] as const, {
    error: 'Category is required',
  }),
  price: z
    .string()
    .min(1, 'Price is required')
    .refine(
      (v) => !Number.isNaN(Number(v)) && Number(v) > 0,
      'Price must be greater than 0',
    ),
  stock: z
    .string()
    .refine(
      (v) => !Number.isNaN(Number(v)) && Number(v) >= 0,
      'Stock must be 0 or more',
    ),
  weight: z.string(),
  status: z.enum(['In Stock', 'Low Stock', 'Out of Stock'] as const, {
    error: 'Status is required',
  }),
});

export type EditFormValues = z.infer<typeof editSchema>;
