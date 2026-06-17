import { DashboardLayout } from '@/components/layout/dashboard';
import React from 'react';

function ProductsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DashboardLayout title="Products" projectName="producter">
      {children}
    </DashboardLayout>
  );
}

export default ProductsLayout;
