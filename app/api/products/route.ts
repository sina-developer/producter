import type { NextRequest } from 'next/server';
import data from '@/data.json';
import type { Product } from '@/containers/products/types';

const products = data.products as Product[];

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const category = searchParams.get('category');
  const status = searchParams.get('status');
  const search = searchParams.get('search')?.toLowerCase() ?? '';
  const page = Math.max(1, Number(searchParams.get('page') ?? 1));
  const limit = Math.min(
    100,
    Math.max(1, Number(searchParams.get('limit') ?? 20)),
  );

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
  const items = filtered.slice(offset, offset + limit);

  return Response.json({
    data: items,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  });
}
