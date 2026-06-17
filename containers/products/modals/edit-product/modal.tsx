'use client';

import { useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import type { Product } from '@/containers/products/types';
import {
  updateProduct,
  type UpdateProductPayload,
} from '@/services/products/update';
import { Field } from '../components/field';
import { CategorySelect } from '../components/category-select';
import { PriceStockRow } from '../components/price-stock-row';
import { WeightField } from '../components/weight-field';
import { StatusSelect } from '../components/status-select';
import { FormFooter } from '../components/form-footer';
import { editSchema, type EditFormValues } from './schema';

interface EditProductModalProps {
  readonly product: Product | null;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

export function EditProductModal({
  product,
  open,
  onOpenChange,
}: EditProductModalProps) {
  const queryClient = useQueryClient();

  const methods = useForm<EditFormValues>({
    resolver: zodResolver(editSchema),
    mode: 'onTouched',
  });

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        category: product.category,
        price: String(product.price),
        stock: String(product.stock),
        weight: product.weight > 0 ? String(product.weight) : '',
        status: product.status,
      });
    }
  }, [product, reset]);

  const mutation = useMutation({
    mutationFn: (payload: UpdateProductPayload) =>
      updateProduct(product!.id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      onOpenChange(false);
      toast.success('Product updated successfully');
    },
    onError: (err) => {
      toast.error(err.message || 'Failed to update product');
    },
  });

  function onValidSubmit(data: EditFormValues) {
    mutation.mutate({
      name: data.name,
      category: data.category,
      price: Number(data.price),
      stock: Number(data.stock),
      weight: Number(data.weight) || 0,
      status: data.status,
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg gap-0 p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-5">
          <DialogTitle className="text-lg font-semibold">
            Edit Product
            {product && (
              <span className="ml-2 font-mono text-sm font-normal text-muted-foreground">
                {product.sku}
              </span>
            )}
          </DialogTitle>
        </DialogHeader>

        <Separator />

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onValidSubmit)}>
            <div className="flex flex-col gap-5 px-6 py-5">
              <Field label="Product Name" required error={errors.name?.message}>
                <Input placeholder="Enter product name" {...register('name')} />
              </Field>

              <Field label="SKU">
                <Input
                  value={product?.sku ?? ''}
                  disabled
                  className="font-mono text-muted-foreground"
                />
              </Field>

              <CategorySelect />
              <PriceStockRow />
              <div className="grid grid-cols-2 gap-4">
                <WeightField />
                <StatusSelect />
              </div>
            </div>

            <Separator />

            <FormFooter
              isSubmitting={mutation.isPending}
              submitLabel="Update Product"
              onCancel={() => onOpenChange(false)}
            />
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
