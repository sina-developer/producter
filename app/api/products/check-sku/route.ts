import type { NextRequest } from 'next/server';
import { readProducts } from '../_helpers';

// ─── GET /api/products/check-sku?sku=ELE-1001 ────────────────────────────────

export async function GET(request: NextRequest) {
  const sku = request.nextUrl.searchParams.get('sku')?.trim();

  if (!sku) {
    return Response.json(
      { error: { message: 'sku query parameter is required' } },
      { status: 400 },
    );
  }

  const products = readProducts();
  const available = products.every((p) => p.sku.toLowerCase() !== sku.toLowerCase());

  return Response.json({ sku: sku.toUpperCase(), available });
}
