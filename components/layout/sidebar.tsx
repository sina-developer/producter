'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Package, Tags, Boxes } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const navItems = [
  { label: 'Products', href: '/products', icon: Package },
  { label: 'Categories', href: '/categories', icon: Tags, disabled: true },
  { label: 'Inventory', href: '/inventory', icon: Boxes, disabled: true },
];

interface SidebarProps {
  readonly onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();
  const user = {
    name: 'Sina',
    email: 'sina@producter.ir',
    avatar: 'https://github.com/sina-developer.png',
  };

  return (
    <TooltipProvider delayDuration={0}>
      <aside className="flex flex-col h-full w-full bg-sidebar border-r border-sidebar-border">
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          <p className="px-2 mb-4 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Navigation
          </p>
          {navItems.map(({ label, href, icon: Icon, disabled }) => {
            const isActive = !disabled && pathname === href;
            const itemClass = cn(
              'flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              disabled && 'opacity-40 select-none',
            );

            return (
              <Tooltip key={href}>
                <TooltipTrigger asChild>
                  {disabled ? (
                    <button
                      disabled
                      className={cn(itemClass, 'w-full cursor-not-allowed')}
                    >
                      <Icon className="size-4 shrink-0" />
                      <span>{label}</span>
                    </button>
                  ) : (
                    <Link href={href} onClick={onClose} className={itemClass}>
                      <Icon className="size-4 shrink-0" />
                      <span>{label}</span>
                    </Link>
                  )}
                </TooltipTrigger>
                {disabled && (
                  <TooltipContent side="right">Coming soon</TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </nav>

        <Separator className="bg-sidebar-border" />

        <div className="px-3 py-4 shrink-0">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-sidebar-accent transition-colors cursor-pointer">
            <Avatar className="size-8 shrink-0">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate leading-none mb-0.5">
                {user.name}
              </p>
              <p className="text-xs text-muted-foreground truncate leading-none">
                {user.email}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </TooltipProvider>
  );
}
