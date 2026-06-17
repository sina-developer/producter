import { Suspense } from 'react';
import { ProductsContainer } from '@/containers/products/products-container';

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContainer />
    </Suspense>
  );
}
