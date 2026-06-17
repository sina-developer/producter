import { http } from '@/services';

export async function deleteProduct(id: number): Promise<void> {
  await http.delete(`/products/${id}`);
}
