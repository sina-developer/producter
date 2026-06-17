import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Field } from './field';
import type { FormValues } from '../new-product/new-products-schema';

export function PriceStockRow() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormValues>();

  return (
    <div className="grid grid-cols-2 gap-4">
      <Field label="Price ($)" required error={errors.price?.message}>
        <Input
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
          {...register('price')}
        />
      </Field>

      <Field label="Stock Quantity" error={errors.stock?.message}>
        <Input type="number" min="0" step="1" {...register('stock')} />
      </Field>
    </div>
  );
}
