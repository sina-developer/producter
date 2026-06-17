import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Product } from '@/containers/products/types';

const DATA_PATH = join(process.cwd(), 'data.json');

export function readProducts(): Product[] {
  const raw = readFileSync(DATA_PATH, 'utf-8');
  return (JSON.parse(raw) as { products: Product[] }).products;
}

export function writeProducts(products: Product[]): void {
  writeFileSync(DATA_PATH, JSON.stringify({ products }, null, 2), 'utf-8');
}
