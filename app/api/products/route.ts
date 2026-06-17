import { z } from 'zod';
import type { NextRequest } from 'next/server';
import type { Product } from '@/containers/products/types';
import { readProducts, writeProducts } from './_helpers';

// ─── GET /api/products ────────────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const category = searchParams.get('category');
  const status = searchParams.get('status');
  const search = searchParams.get('search')?.toLowerCase() ?? '';
  const page = Math.max(1, Number(searchParams.get('page') ?? 1));
  const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit') ?? 20)));

  const products = readProducts();

  const filtered = products.filter((p) => {
    const matchCategory = !category || p.category === category;
    const matchStatus = !status || p.status === status;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search) ||
      p.sku.toLowerCase().includes(search);
    return matchCategory && matchStatus && matchSearch;
  });

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;

  return Response.json({
    data: filtered.slice(offset, offset + limit),
    pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
  });
}

// ─── POST /api/products ───────────────────────────────────────────────────────

const createProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  sku: z.string().min(1, 'SKU is required'),
  category: z.enum(['Electronics', 'Furniture', 'Apparel'] as const),
  price: z.coerce.number().positive('Price must be greater than 0'),
  stock: z.coerce.number().int().min(0, 'Stock must be 0 or more'),
  weight: z.coerce.number().min(0).default(0),
  status: z.enum(['In Stock', 'Low Stock', 'Out of Stock'] as const),
});

export async function POST(request: NextRequest) {
  const body: unknown = await request.json();
  const parsed = createProductSchema.safeParse(body);

  if (!parsed.success) {
    const errors = Object.fromEntries(
      parsed.error.issues.map((issue) => [issue.path.join('.'), issue.message]),
    );
    return Response.json({ errors }, { status: 422 });
  }

  const { name, sku, category, price, stock, weight, status } = parsed.data;
  const products = readProducts();

  const skuTaken = products.some((p) => p.sku.toLowerCase() === sku.toLowerCase());
  if (skuTaken) {
    return Response.json(
      { error: { message: 'This SKU is already in use' } },
      { status: 409 },
    );
  }

  const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

  const newProduct: Product = {
    id: nextId,
    sku: sku.toUpperCase(),
    name,
    category,
    price,
    stock,
    weight,
    status,
  };

  writeProducts([newProduct, ...products]);

  return Response.json(newProduct, { status: 201 });
}
