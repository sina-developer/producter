import { useFormContext, useWatch } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Field } from './field';

// Works with any form that has `weight: string` and `category: string` fields

export function WeightField() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();
  const category = useWatch({ control, name: 'category' });

  return (
    <Field
      label="Weight (kg)"
      error={(errors.weight?.message as string) ?? undefined}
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
  );
}
