'use client';

import { useRef, useEffect, useState, useMemo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Search, Download, Plus, Loader2 } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

import { ALL_PRODUCTS, PAGE_SIZE, ROW_HEIGHT } from './data';
import { ProductRow, GRID_COLS, COLUMNS } from './components/product-row';

export function ProductsContainer() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [loadedCount, setLoadedCount] = useState(PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return ALL_PRODUCTS.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      const matchCategory = category === 'all' || p.category === category;
      const matchStatus = status === 'all' || p.status === status;
      return matchSearch && matchCategory && matchStatus;
    });
  }, [search, category, status]);

  const products = useMemo(
    () => filtered.slice(0, loadedCount),
    [filtered, loadedCount],
  );
  const hasMore = loadedCount < filtered.length;

  useEffect(() => {
    setLoadedCount(PAGE_SIZE);
  }, [search, category, status]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const cap = filtered.length;
    function applyNextPage() {
      setLoadedCount((c) => Math.min(c + PAGE_SIZE, cap));
      setIsLoadingMore(false);
    }
    function loadNextPage() {
      setIsLoadingMore(true);
      setTimeout(applyNextPage, 400);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !isLoadingMore) loadNextPage();
      },
      { root: scrollRef.current, threshold: 0.1 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, filtered.length]);

  const rowVirtualizer = useVirtualizer({
    count: products.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 8,
  });

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-xs">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search inventory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>

        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Electronics">Electronics</SelectItem>
            <SelectItem value="Furniture">Furniture</SelectItem>
            <SelectItem value="Apparel">Apparel</SelectItem>
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Any Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Status</SelectItem>
            <SelectItem value="In Stock">In Stock</SelectItem>
            <SelectItem value="Low Stock">Low Stock</SelectItem>
            <SelectItem value="Out of Stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>

        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download />
            Export
          </Button>
          <Button size="sm">
            <Plus />
            Add Product
          </Button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div
          className={cn(
            'grid shrink-0 border-b border-border bg-muted/40 px-4',
            GRID_COLS,
          )}
          style={{ height: ROW_HEIGHT - 8 }}
        >
          {COLUMNS.map((col) => (
            <div
              key={col}
              className="flex items-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              {col}
            </div>
          ))}
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {products.length === 0 && !isLoadingMore ? (
            <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
              No products match your filters.
            </div>
          ) : (
            <div
              style={{
                height: rowVirtualizer.getTotalSize(),
                position: 'relative',
              }}
            >
              {rowVirtualizer.getVirtualItems().map((vRow) => (
                <ProductRow
                  key={vRow.key}
                  product={products[vRow.index]}
                  top={vRow.start}
                  height={vRow.size}
                />
              ))}
            </div>
          )}

          <div ref={sentinelRef} className="h-1" />

          {isLoadingMore && (
            <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Loading more…
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-border px-4 py-2.5 text-sm text-muted-foreground">
          <span>
            Showing{' '}
            <strong className="text-foreground">{products.length}</strong> of{' '}
            <strong className="text-foreground">{filtered.length}</strong>{' '}
            products
          </span>
          {!hasMore && filtered.length > 0 && (
            <span className="text-xs">All products loaded</span>
          )}
        </div>
      </div>
    </div>
  );
}
