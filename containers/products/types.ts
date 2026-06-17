export type Status = 'In Stock' | 'Low Stock' | 'Out of Stock';
export type Category = 'Electronics' | 'Furniture' | 'Apparel';

export interface Product {
  id: number;
  sku: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  weight: number;
  status: Status;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ProductsResponse {
  data: Product[];
  pagination: Pagination;
}
