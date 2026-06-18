import { useFormContext, Controller } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CATEGORIES } from '../../constants/products';
import { Field } from './field';
import type { FormValues } from '../new-product/new-products-schema';

export function CategorySelect() {
  const {
    control,
    formState: { errors },
  } = useFormContext<FormValues>();

  return (
    <Field label="Category" required error={errors.category?.message}>
      <Controller
        control={control}
        name="category"
        render={({ field }) => (
          <Select
            value={field.value ?? ''}
            onValueChange={(v) => {
              field.onChange(v);
              field.onBlur();
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent >
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </Field>
  );
}
