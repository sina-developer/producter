import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Product } from '../types';
import { StatusBadge } from './status-badge';

export const GRID_COLS = 'grid-cols-[100px_1fr_130px_90px_70px_140px_80px]';
export const COLUMNS = [
  'SKU',
  'PRODUCT NAME',
  'CATEGORY',
  'PRICE',
  'STOCK',
  'STATUS',
  'ACTIONS',
] as const;

interface ProductRowProps {
  readonly product: Product;
  readonly top: number;
  readonly height: number;
}

export function ProductRow({ product: p, top, height }: ProductRowProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height,
        transform: `translateY(${top}px)`,
      }}
      className={cn(
        'grid border-b border-border px-4 transition-colors hover:bg-muted/40',
        GRID_COLS,
      )}
    >
      <div className="flex items-center font-mono text-xs text-muted-foreground">
        {p.sku}
      </div>
      <div className="flex items-center text-sm font-medium">{p.name}</div>
      <div className="flex items-center text-sm text-muted-foreground">
        {p.category}
      </div>
      <div className="flex items-center text-sm">${p.price.toFixed(2)}</div>
      <div className="flex items-center text-sm">{p.stock}</div>
      <div className="flex items-center">
        <StatusBadge status={p.status} />
      </div>
      <div className="flex items-center">
        <Button variant="ghost" size="xs">
          Edit
        </Button>
      </div>
    </div>
  );
}
