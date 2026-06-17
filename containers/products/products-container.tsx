'use client';

import { useState } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import { useProducts } from './hooks/use-products';
import { FilterBar } from './components/filter-bar';
import { ProductsTable } from './components/table';

export function ProductsContainer() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');

  const debouncedSearch = useDebounce(search);

  const { data, isFetchingNextPage, hasNextPage, fetchNextPage, isLoading } =
    useProducts({ search: debouncedSearch, category, status });

  const products = data?.pages.flatMap((p) => p.data) ?? [];
  const total = data?.pages[0]?.pagination.total ?? 0;

  return (
    <div className="flex flex-col h-full gap-4">
      <FilterBar
        search={search}
        category={category}
        status={status}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onStatusChange={setStatus}
      />
      <ProductsTable
        products={products}
        total={total}
        isLoading={isLoading}
        isFetchingNextPage={isFetchingNextPage}
        hasNextPage={hasNextPage ?? false}
        onLoadMore={fetchNextPage}
      />
    </div>
  );
}
