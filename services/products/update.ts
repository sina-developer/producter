import { http } from '@/services';
import type { Product, Category, Status } from '@/containers/products/types';

export interface UpdateProductPayload {
  name: string;
  category: Category;
  price: number;
  stock: number;
  weight: number;
  status: Status;
}

export async function updateProduct(
  id: number,
  payload: UpdateProductPayload,
): Promise<Product> {
  const res = await http.put<Product>(`/products/${id}`, payload);
  return res.data;
}
