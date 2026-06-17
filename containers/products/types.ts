export type Status = 'In Stock' | 'Low Stock' | 'Out of Stock';
export type Category = 'Electronics' | 'Furniture' | 'Apparel';

export interface Product {
  id: number;
  sku: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  status: Status;
}
