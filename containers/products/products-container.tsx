'use client';

import { useUrlFilters } from '@/hooks/use-url-filters';
import { useProducts } from './hooks/use-products';
import { FilterBar } from './components/filter-bar';
import { ProductsTable } from './components/table';

export function ProductsContainer() {
  const {
    search,
    debouncedSearch,
    category,
    status,
    setSearch,
    setCategory,
    setStatus,
    resetFilters,
  } = useUrlFilters();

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
        onReset={resetFilters}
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
