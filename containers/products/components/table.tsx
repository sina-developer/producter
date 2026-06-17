'use client';

import { useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import type { Product } from '../types';
import { ProductRow, GRID_COLS, COLUMNS } from './product-row';
import { ROW_HEIGHT } from '../data';
import { EditProductModal } from '../modals/edit-product/modal';
import { DeleteProductModal } from '../modals/delete-modal/modal';

interface ProductsTableProps {
  readonly products: Product[];
  readonly total: number;
  readonly isLoading: boolean;
  readonly isFetchingNextPage: boolean;
  readonly hasNextPage: boolean;
  readonly onLoadMore: () => void;
}

export function ProductsTable({
  products,
  total,
  isLoading,
  isFetchingNextPage,
  hasNextPage,
  onLoadMore,
}: ProductsTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const rowVirtualizer = useVirtualizer({
    count: products.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 8,
  });

  useIntersectionObserver(sentinelRef, onLoadMore, {
    root: scrollRef,
    threshold: 0.1,
    enabled: hasNextPage && !isFetchingNextPage,
  });

  return (
    <>
      <EditProductModal
        product={editingProduct}
        open={!!editingProduct}
        onOpenChange={(open) => {
          if (!open) setEditingProduct(null);
        }}
      />
      <DeleteProductModal
        product={deletingProduct}
        open={!!deletingProduct}
        onOpenChange={(open) => {
          if (!open) setDeletingProduct(null);
        }}
      />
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
          {isLoading && (
            <div className="flex h-48 items-center justify-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Loading products…
            </div>
          )}
          {!isLoading && products.length === 0 && (
            <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
              No products match your filters.
            </div>
          )}
          {!isLoading && products.length > 0 && (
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
                  onEdit={setEditingProduct}
                  onDelete={setDeletingProduct}
                />
              ))}
            </div>
          )}

          <div ref={sentinelRef} className="h-1" />

          {isFetchingNextPage && (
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
            <strong className="text-foreground">{total}</strong> products
          </span>
          {!hasNextPage && total > 0 && (
            <span className="text-xs">All products loaded</span>
          )}
        </div>
      </div>
    </>
  );
}
