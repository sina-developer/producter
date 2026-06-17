import { http } from '@/services';
import type { ProductsResponse } from '@/containers/products/types';

export interface ListProductsParams {
  search?: string;
  category?: string;
  status?: string;
  page?: number;
  limit?: number;
  signal?: AbortSignal;
}

export async function listProducts(
  params: ListProductsParams = {},
): Promise<ProductsResponse> {
  const { signal, ...rest } = params;
  const query = new URLSearchParams();

  if (rest.search) query.set('search', rest.search);
  if (rest.category) query.set('category', rest.category);
  if (rest.status) query.set('status', rest.status);
  if (rest.page) query.set('page', String(rest.page));
  if (rest.limit) query.set('limit', String(rest.limit));

  const res = await http.get<ProductsResponse>(`/products?${query}`, { signal });
  return res.data;
}
