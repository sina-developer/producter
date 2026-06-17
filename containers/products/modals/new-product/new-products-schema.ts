import { z } from 'zod';

export const DESCRIPTION_MAX = 250;

export const schema = z
  .object({
    name: z.string().min(1, 'Product name is required'),
    sku: z.string().min(1, 'SKU is required'),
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
    description: z
      .string()
      .max(DESCRIPTION_MAX, `Max ${DESCRIPTION_MAX} characters`),
  })
  .superRefine((data, ctx) => {
    if (data.category === 'Electronics') {
      const w = Number(data.weight);
      if (!data.weight.trim() || Number.isNaN(w) || w <= 0) {
        ctx.addIssue({
          code: 'custom',
          path: ['weight'],
          message: 'Electronics products require a weight greater than 0 kg',
        });
      }
    }
  });

export type FormValues = z.infer<typeof schema>;

export const DEFAULT_VALUES = {
  name: '',
  sku: '',
  category: undefined,
  price: '',
  stock: '0',
  weight: '',
  status: 'In Stock',
  description: '',
} as unknown as FormValues;
