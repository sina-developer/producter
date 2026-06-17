import { faker } from '@faker-js/faker';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Product, Category, Status } from '../containers/products/types';
import {
  CATEGORIES,
  CAT_PREFIX,
} from '../containers/products/constants/products';

const PRODUCT_NAMES: Record<Category, string[]> = {
  Electronics: [
    'Wireless Mouse',
    'Mechanical Keyboard',
    'USB-C Hub',
    'Monitor Stand',
    'Webcam HD',
    'Noise-Cancelling Headphones',
    'Portable SSD',
    'LED Desk Lamp',
    'Smart Speaker',
    'Graphics Tablet',
  ],
  Furniture: [
    'Ergonomic Office Chair',
    'Standing Desk',
    'Bookshelf',
    'Filing Cabinet',
    'Monitor Arm',
    'Desk Organiser',
    'Footrest',
    'Lumbar Cushion',
    'Cable Management Tray',
    'Storage Ottoman',
  ],
  Apparel: [
    'Cotton Hoodie',
    'Slim Fit Chinos',
    'Merino Wool Sweater',
    'Denim Jacket',
    'Linen Shirt',
    'Running Shorts',
    'Leather Belt',
    'Wool Socks',
    'Waterproof Jacket',
    'Polo Shirt',
  ],
};

function deriveStatus(stock: number): Status {
  if (stock === 0) return 'Out of Stock';
  if (stock < 10) return 'Low Stock';
  return 'In Stock';
}

function generateProduct(index: number): Product {
  const category = faker.helpers.arrayElement(CATEGORIES);
  const name = faker.helpers.arrayElement(PRODUCT_NAMES[category]);
  const stock = faker.helpers.weightedArrayElement([
    { value: 0, weight: 1 },
    { value: faker.number.int({ min: 1, max: 9 }), weight: 2 },
    { value: faker.number.int({ min: 10, max: 300 }), weight: 7 },
  ]);

  const weightRanges: Record<Category, [number, number]> = {
    Electronics: [0.1, 5],
    Furniture: [5, 80],
    Apparel: [0.1, 2],
  };
  const [minW, maxW] = weightRanges[category];

  return {
    id: index + 1,
    sku: `${CAT_PREFIX[category]}-${faker.string.numeric(3)}`,
    name,
    category,
    price: Number.parseFloat(
      faker.commerce.price({ min: 9.99, max: 999, dec: 2 }),
    ),
    stock,
    weight: Number.parseFloat(
      faker.number
        .float({ min: minW, max: maxW, fractionDigits: 1 })
        .toFixed(1),
    ),
    status: deriveStatus(stock),
  };
}

const COUNT = 200;
const products: Product[] = Array.from({ length: COUNT }, (_, i) =>
  generateProduct(i),
);

const outputPath = resolve(process.cwd(), 'data.json');
writeFileSync(outputPath, JSON.stringify({ products }, null, 2));

console.log(`✓ Seeded ${COUNT} products → data.json`);
