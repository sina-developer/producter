'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import type { Product } from '@/containers/products/types';
import { addProduct, type CreateProductPayload } from '@/services/products/add';
import { schema, DEFAULT_VALUES, type FormValues } from './new-products-schema';
import { Field } from '../components/field';
import { SkuInput } from '../components/sku-input';
import { CategorySelect } from '../components/category-select';
import { PriceStockRow } from '../components/price-stock-row';
import { WeightField } from '../components/weight-field';
import { StatusSelect } from '../components/status-select';
import { FormFooter } from '../components/form-footer';
import { toast } from 'sonner';

interface AddNewProductModalProps {
  readonly trigger: React.ReactNode;
  readonly onSubmit?: (product: Product) => void;
}

export function AddNewProductModal({
  trigger,
  onSubmit,
}: AddNewProductModalProps) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const methods = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  });

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = methods;

  const mutation = useMutation({
    mutationFn: addProduct,
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.removeQueries({ queryKey: ['check-sku'] });
      onSubmit?.(created);
      handleOpenChange(false);
      toast.success('Product created successfully');
    },
    onError: (err) => {
      toast.error(err.message || 'Failed to create product');
    },
  });

  function handleOpenChange(next: boolean) {
    if (!next) reset(DEFAULT_VALUES);
    setOpen(next);
  }

  function onValidSubmit(data: FormValues) {
    const payload: CreateProductPayload = {
      name: data.name,
      sku: data.sku,
      category: data.category,
      price: Number(data.price),
      stock: Number(data.stock),
      weight: Number(data.weight) || 0,
      status: data.status,
    };
    mutation.mutate(payload);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="sm:max-w-lg gap-0 p-0 overflow-hidden" >
        <DialogHeader className="px-6 pt-6 pb-5">
          <DialogTitle className="text-lg font-semibold">
            Add New Product
          </DialogTitle>
        </DialogHeader>

        <Separator />

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onValidSubmit)}>
            <div className="flex flex-col gap-5 px-6 py-5">
              <Field label="Product Name" required error={errors.name?.message}>
                <Input placeholder="Enter product name" {...register('name')} />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <SkuInput />
                <CategorySelect />
              </div>

              <PriceStockRow />
              <div className="grid grid-cols-2 gap-4">
                <WeightField />
                <StatusSelect />
              </div>
            </div>

            <Separator />

            <FormFooter
              isSubmitting={mutation.isPending}
              onCancel={() => handleOpenChange(false)}
            />
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
