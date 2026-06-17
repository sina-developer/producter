import { Button } from '@/components/ui/button';
import type { Product } from '../types';
import { StatusBadge } from './status-badge';


interface ProductRowProps {
  readonly product: Product;
  readonly index: number;
  readonly measureRef: (node: Element | null) => void;
  readonly onEdit: (product: Product) => void;
  readonly onDelete: (product: Product) => void;
}

function Cell({
  label,
  children,
  className,
}: {
  readonly label: string;
  readonly children: React.ReactNode;
  readonly className?: string;
}) {
  return (
    <td
      className={`flex items-center justify-between gap-4 border-border px-4 py-2 md:table-cell md:border-b-0 md:py-4 ${className ?? ''}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground md:hidden">
        {label}
      </span>
      {children}
    </td>
  );
}

export function ProductRow({
  product: p,
  index,
  measureRef,
  onEdit,
  onDelete,
}: ProductRowProps) {
  return (
    <tr
      ref={measureRef}
      data-index={index}
      className="block border-b border-border transition-colors last:border-0 hover:bg-muted/40 md:table-row md:border-b"
    >
      <Cell label="SKU">
        <span className="font-mono text-xs text-muted-foreground">{p.sku}</span>
      </Cell>

      <Cell label="Product Name" className=" md:w-[250px]">
        <span className="text-sm font-medium">{p.name}</span>
      </Cell>

      <Cell label="Category">
        <span className="text-sm text-muted-foreground">{p.category}</span>
      </Cell>

      <Cell label="Price">
        <span className="text-sm">${p.price.toFixed(2)}</span>
      </Cell>

      <Cell label="Stock">
        <span className="text-sm">{p.stock}</span>
      </Cell>

      <Cell label="Weight">
        <span className="text-sm text-muted-foreground">
          {p.weight > 0 ? `${p.weight} kg` : '—'}
        </span>
      </Cell>

      <Cell label="Status">
        <StatusBadge status={p.status} />
      </Cell>

      <td className="flex items-center gap-2 px-4 py-2 md:table-cell md:py-0">
        <Button
          variant="secondary"
          className="flex-1"
          onClick={() => onEdit(p)}
        >
          Edit
        </Button>
        <Button
          variant="destructive"
          className="text-destructive hover:text-destructive flex-1"
          onClick={() => onDelete(p)}
        >
          Delete
        </Button>
      </td>
    </tr>
  );
}
