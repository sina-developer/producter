import { useInfiniteQuery } from '@tanstack/react-query';
import { listProducts } from '@/services/products/list';
import { PAGE_SIZE } from '../constants/products';

export interface ProductFilters {
  search: string;
  category: string;
  status: string;
}

export function useProducts(filters: ProductFilters) {
  const category = filters.category === 'all' ? undefined : filters.category;
  const status = filters.status === 'all' ? undefined : filters.status;
  const search = filters.search || undefined;

  return useInfiniteQuery({
    queryKey: ['products', filters],
    queryFn: ({ pageParam, signal }) =>
      listProducts({
        page: pageParam,
        limit: PAGE_SIZE,
        search,
        category,
        status,
        signal,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination.hasNext ? lastPage.pagination.page + 1 : undefined,
  });
}
