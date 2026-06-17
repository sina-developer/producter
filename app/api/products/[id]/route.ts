import { z } from 'zod';
import type { NextRequest } from 'next/server';
import type { Product } from '@/containers/products/types';
import { readProducts, writeProducts } from '../_helpers';

const updateSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.enum(['Electronics', 'Furniture', 'Apparel'] as const),
  price: z.coerce.number().positive('Price must be greater than 0'),
  stock: z.coerce.number().int().min(0, 'Stock must be 0 or more'),
  weight: z.coerce.number().min(0).default(0),
  status: z.enum(['In Stock', 'Low Stock', 'Out of Stock'] as const),
});

// ─── PUT /api/products/:id ────────────────────────────────────────────────────

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);

  if (!Number.isInteger(numId) || numId <= 0) {
    return Response.json({ error: { message: 'Invalid product id' } }, { status: 400 });
  }

  const body: unknown = await request.json();
  const parsed = updateSchema.safeParse(body);

  if (!parsed.success) {
    const errors = Object.fromEntries(
      parsed.error.issues.map((issue) => [issue.path.join('.'), issue.message]),
    );
    return Response.json({ errors }, { status: 422 });
  }

  const products = readProducts();
  const index = products.findIndex((p) => p.id === numId);

  if (index === -1) {
    return Response.json({ error: { message: 'Product not found' } }, { status: 404 });
  }

  const updated: Product = {
    ...products[index],
    ...parsed.data,
  };

  products[index] = updated;
  writeProducts(products);

  return Response.json(updated);
}

// ─── DELETE /api/products/:id ─────────────────────────────────────────────────

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);

  if (!Number.isInteger(numId) || numId <= 0) {
    return Response.json({ error: { message: 'Invalid product id' } }, { status: 400 });
  }

  const products = readProducts();
  const index = products.findIndex((p) => p.id === numId);

  if (index === -1) {
    return Response.json({ error: { message: 'Product not found' } }, { status: 404 });
  }

  products.splice(index, 1);
  writeProducts(products);

  return new Response(null, { status: 204 });
}
