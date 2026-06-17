import type { Category, Product, Status } from './types';

const PRODUCT_NAMES = [
  'Precision Gaming Mouse',
  'Ergonomic Office Chair',
  'Cotton Blend Hoodie',
  'Mechanical Keyboard TKL',
  'Standing Desk - Walnut',
  'Slim Fit Chinos',
  'Wireless Earbuds Pro',
  'Bookshelf - Oak Finish',
  'LED Desk Lamp',
  'Noise-Cancelling Headphones',
  'Leather Bifold Wallet',
  'Portable Charger 20000mAh',
];

const CATEGORIES: Category[] = ['Electronics', 'Furniture', 'Apparel'];
const PRICES = [59.99, 249, 45, 129, 499, 65, 159, 180, 39.99, 299, 29.99, 49.99];
const STOCKS = [142, 8, 0, 53, 12, 4, 210, 0, 87, 3, 25, 0];
const CAT_PREFIX: Record<Category, string> = { Electronics: 'ELE', Furniture: 'FUR', Apparel: 'APP' };

function deriveStatus(stock: number): Status {
  if (stock === 0) return 'Out of Stock';
  if (stock < 10) return 'Low Stock';
  return 'In Stock';
}

export const ALL_PRODUCTS: Product[] = Array.from({ length: 124 }, (_, i) => {
  const category = CATEGORIES[i % CATEGORIES.length];
  const stock = STOCKS[i % STOCKS.length];
  return {
    id: i,
    sku: `${CAT_PREFIX[category]}-${String(100 + i).padStart(3, '0')}`,
    name: PRODUCT_NAMES[i % PRODUCT_NAMES.length],
    category,
    price: PRICES[i % PRICES.length],
    stock,
    status: deriveStatus(stock),
  };
});

export const PAGE_SIZE = 20;
export const ROW_HEIGHT = 56;
