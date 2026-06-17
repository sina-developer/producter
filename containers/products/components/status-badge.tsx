import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Status } from '../types';

export function StatusBadge({ status }: { readonly status: Status }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'rounded-full font-medium',
        status === 'In Stock' && 'border-green-200 bg-green-50 text-green-700',
        status === 'Low Stock' &&
          'border-orange-200 bg-orange-50 text-orange-700',
        status === 'Out of Stock' && 'border-red-200 bg-red-50 text-red-700',
      )}
    >
      {status}
    </Badge>
  );
}
