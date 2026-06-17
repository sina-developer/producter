import { useEffect } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/use-debounce';
import { checkSkuUnique } from '@/services/products/check-sku';
import { Field } from './field';
import type { FormValues } from '../new-product/new-products-schema';

export function SkuInput() {
  const {
    register,
    control,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext<FormValues>();

  const rawSku = useWatch({ control, name: 'sku' }) ?? '';
  const debouncedSku = useDebounce(rawSku, 500);

  const { data, isFetching } = useQuery({
    queryKey: ['check-sku', debouncedSku],
    queryFn: () => checkSkuUnique(debouncedSku),
    enabled: debouncedSku.trim().length > 0,
    staleTime: 30_000,
  });

  useEffect(() => {
    if (data === undefined) return;
    if (data.available) {
      clearErrors('sku');
    } else {
      setError('sku', { message: 'This SKU is already in use' });
    }
  }, [data, setError, clearErrors]);

  return (
    <Field label="SKU" required error={errors.sku?.message}>
      <div className="relative">
        <Input
          placeholder="e.g. ELE-1002"
          {...register('sku')}
          className={isFetching ? 'pr-8' : ''}
        />
        {isFetching && (
          <Loader2 className="absolute right-2.5 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        )}
      </div>
    </Field>
  );
}
