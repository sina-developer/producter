import { http } from '@/services';
import type { Product, Category } from '@/containers/products/types';

export interface CreateProductPayload {
  name: string;
  sku: string;
  category: Category;
  price: number;
  stock: number;
}

export async function addProduct(payload: CreateProductPayload): Promise<Product> {
  const res = await http.post<Product>('/products', payload);
  return res.data;
}
