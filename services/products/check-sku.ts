import { http } from '@/services';

export interface CheckSkuResult {
  sku: string;
  available: boolean;
}

export async function checkSkuUnique(sku: string): Promise<CheckSkuResult> {
  const res = await http.get<CheckSkuResult>(
    `/products/check-sku?sku=${encodeURIComponent(sku)}`,
  );
  return res.data;
}
