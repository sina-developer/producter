'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useDebounce } from './use-debounce';

export interface UrlFilters {
  search: string;
  setSearch: (v: string) => void;
  debouncedSearch: string;
  category: string;
  setCategory: (v: string) => void;
  status: string;
  setStatus: (v: string) => void;
  resetFilters: () => void;
}

export function useUrlFilters(): UrlFilters {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get('search') ?? '');
  const debouncedSearch = useDebounce(search);

  const buildUrl = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (!value || value === 'all') params.delete(key);
        else params.set(key, value);
      }
      const qs = params.toString();
      const suffix = qs ? '?' + qs : '';
      return pathname + suffix;
    },
    [pathname, searchParams],
  );

  useEffect(() => {
    router.replace(buildUrl({ search: debouncedSearch }), { scroll: false });
  }, [debouncedSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  const setCategory = useCallback(
    (v: string) => router.replace(buildUrl({ category: v }), { scroll: false }),
    [buildUrl, router],
  );

  const setStatus = useCallback(
    (v: string) => router.replace(buildUrl({ status: v }), { scroll: false }),
    [buildUrl, router],
  );

  // Clears all three params in a single router.replace to avoid stale-snapshot races
  const resetFilters = useCallback(() => {
    setSearch('');
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  return {
    search,
    debouncedSearch,
    category: searchParams.get('category') ?? 'all',
    status: searchParams.get('status') ?? 'all',
    setSearch,
    setCategory,
    setStatus,
    resetFilters,
  };
}
