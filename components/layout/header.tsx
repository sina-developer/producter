'use client';

import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface HeaderProps {
  readonly title?: string;
  readonly projectName?: string;
  readonly onMenuClick?: () => void;
}

export function Header({
  title = 'Overview',
  projectName = 'Dotone',
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center h-14 px-4 gap-3 bg-background border-b border-border shrink-0">
      <Button
        variant="ghost"
        size="icon-sm"
        className="lg:hidden text-muted-foreground"
        onClick={onMenuClick}
      >
        <Menu />
      </Button>

      <div className="flex items-center gap-4">
        <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20">
          {projectName}
        </span>

        <Separator orientation="vertical" className="h-5 bg-gray-300" />

        <h1 className="text-sm font-semibold text-foreground">{title}</h1>
      </div>

      {/* Right side slot — extend here with search, notifications, etc. */}
      <div className="ml-auto flex items-center gap-2" />
    </header>
  );
}
