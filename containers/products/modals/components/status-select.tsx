import { useFormContext, Controller } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { STATUSES } from '../../constants/products';
import { Field } from './field';

// Works with any form that has a `status: string` field

export function StatusSelect() {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Field
      label="Status"
      required
      error={(errors.status?.message as string) ?? undefined}
    >
      <Controller
        control={control}
        name="status"
        render={({ field }) => (
          <Select
            value={field.value ?? ''}
            onValueChange={(v) => {
              field.onChange(v);
              field.onBlur();
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a status" />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </Field>
  );
}
