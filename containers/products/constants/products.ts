import type { Category, Status } from '@/containers/products/types';

export const CATEGORIES: Category[] = ['Electronics', 'Furniture', 'Apparel'];

export const STATUSES: Status[] = ['In Stock', 'Low Stock', 'Out of Stock'];

export const CAT_PREFIX: Record<Category, string> = {
  Electronics: 'ELE',
  Furniture: 'FUR',
  Apparel: 'APP',
};

export const STATUS_STYLES: Record<Status, string> = {
  'In Stock': 'border-green-200 bg-green-50 text-green-700',
  'Low Stock': 'border-orange-200 bg-orange-50 text-orange-700',
  'Out of Stock': 'border-red-200 bg-red-50 text-red-700',
};

export const PAGE_SIZE = 20;
export const ROW_HEIGHT = 56;

export const COLUMNS = [
  'SKU',
  'PRODUCT NAME',
  'CATEGORY',
  'PRICE',
  'STOCK',
  'WEIGHT',
  'STATUS',
  'ACTIONS',
] as const;
