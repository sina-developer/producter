import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Status } from '../types';
import { STATUS_STYLES } from '@/containers/products/constants/products';

export function StatusBadge({ status }: { readonly status: Status }) {
  return (
    <Badge
      variant="outline"
      className={cn('rounded-full font-medium', STATUS_STYLES[status])}
    >
      {status}
    </Badge>
  );
}
