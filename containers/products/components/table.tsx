'use client';

import { useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Loader2 } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import type { Product } from '../types';
import { ProductRow } from './product-row';
import { EditProductModal } from '../modals/edit-product/modal';
import { DeleteProductModal } from '../modals/delete-modal/modal';
import { COLUMNS, ROW_HEIGHT } from '../constants/products';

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
    measureElement: (el) => el.getBoundingClientRect().height,
    overscan: 8,
  });

  useIntersectionObserver(sentinelRef, onLoadMore, {
    root: scrollRef,
    threshold: 0.1,
    enabled: hasNextPage && !isFetchingNextPage,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const totalSize = rowVirtualizer.getTotalSize();
  const paddingTop = virtualItems.length > 0 ? virtualItems[0].start : 0;
  const paddingBottom =
    virtualItems.length > 0 ? totalSize - (virtualItems.at(-1)?.end ?? 0) : 0;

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
            <table className="w-full border-collapse">
              <thead className="sticky top-0 z-10 hidden bg-muted md:table-header-group">
                <tr>
                  {COLUMNS.map((col) => (
                    <th
                      key={col}
                      className="border-b border-border px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {paddingTop > 0 && (
                  <tr style={{ height: paddingTop }}>
                    <td colSpan={COLUMNS.length} />
                  </tr>
                )}

                {virtualItems.map((vRow) => (
                  <ProductRow
                    key={vRow.key}
                    index={vRow.index}
                    product={products[vRow.index]}
                    measureRef={rowVirtualizer.measureElement}
                    onEdit={setEditingProduct}
                    onDelete={setDeletingProduct}
                  />
                ))}

                {paddingBottom > 0 && (
                  <tr style={{ height: paddingBottom }}>
                    <td colSpan={COLUMNS.length} />
                  </tr>
                )}
              </tbody>
            </table>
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
        </div>
      </div>
    </>
  );
}
