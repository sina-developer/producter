import { useFormContext, useWatch } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Field } from './field';
import type { FormValues } from '../new-product/new-products-schema';

export function WeightField() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<FormValues>();
  const category = useWatch({ control, name: 'category' });

  return (
    <div className="grid grid-cols-2 gap-4">
      <Field
        label="Weight (kg)"
        error={errors.weight?.message}
        hint={
          category === 'Electronics' ? (
            <span className="text-[11px] text-amber-500">
              Required for Electronics
            </span>
          ) : undefined
        }
      >
        <Input
          type="number"
          min="0"
          step="0.1"
          placeholder="0.0"
          {...register('weight')}
        />
      </Field>
    </div>
  );
}
