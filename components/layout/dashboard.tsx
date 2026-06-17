'use client';

import { useState } from 'react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

interface DashboardLayoutProps {
  readonly children: React.ReactNode;
  readonly title?: string;
  readonly projectName?: string;
}

export function DashboardLayout({
  children,
  title,
  projectName,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-1 h-screen flex-col min-w-0 overflow-hidden max-h-screen">
      <Header
        title={title}
        projectName={projectName}
        onMenuClick={() => setSidebarOpen(true)}
      />

      <div className="flex flex-1 overflow-hidden bg-background">
        <div className="hidden lg:flex lg:w-[260px] lg:shrink-0">
          <Sidebar />
        </div>

        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="p-0 w-[260px]">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </SheetContent>
        </Sheet>
        <main className="flex-1 overflow-y-auto p-6 ">{children}</main>
      </div>
    </div>
  );
}
