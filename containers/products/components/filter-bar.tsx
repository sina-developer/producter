import { Search, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AddNewProductModal } from '../modals/new-product/new-products';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CATEGORIES, STATUSES } from '../constants/products';

interface FilterBarProps {
  readonly search: string;
  readonly category: string;
  readonly status: string;
  readonly onSearchChange: (value: string) => void;
  readonly onCategoryChange: (value: string) => void;
  readonly onStatusChange: (value: string) => void;
  readonly onReset: () => void;
}

export function FilterBar({
  search,
  category,
  status,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
  onReset,
}: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-xs">
      <div className="relative min-w-48 flex-1">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search inventory..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-8"
        />
      </div>

      <Select value={category} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-full md:w-40">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {CATEGORIES.map((c) => (
            <SelectItem key={c} value={c}>
              {c}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={status} onValueChange={onStatusChange}>
        <SelectTrigger className="w-full md:w-36">
          <SelectValue placeholder="Any Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any Status</SelectItem>
          {STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="ml-auto w-full md:w-auto flex items-center gap-2">
        <Button
          variant="outline"
          className="flex-1"
          disabled={!search && category === 'all' && status === 'all'}
          onClick={onReset}
        >
          <X />
          Clear Filters
        </Button>
        <AddNewProductModal
          trigger={
            <Button className="flex-1">
              <Plus />
              Add Product
            </Button>
          }
        />
      </div>
    </div>
  );
}
