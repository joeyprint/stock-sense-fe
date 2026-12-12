import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';
import type { NavItem } from './navItems';

type TopNavProps = {
  items: NavItem[];
  active?: string;
  /** Search box, 360px; shrinks on smaller desktops. */
  search?: ReactNode;
  /** Icon buttons on the right, e.g. notifications. */
  actions?: ReactNode;
  className?: string;
};

/** Main menu on desktop (Hi-fi "Docs · Nav rail & Top nav"): 72px on top, content up to 1216px wide. */
export function TopNav({ items, active, search, actions, className }: TopNavProps) {
  return (
    <header className={cn('w-full border-b border-border bg-white', className)}>
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-8 px-8">
        <Logo withName />
        <nav aria-label="เมนูหลัก" className="flex h-full gap-1">
          {items.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === active ? 'page' : undefined}
              className={cn(
                'flex items-center border-y-3 border-transparent px-3 whitespace-nowrap outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-700',
                href === active
                  ? 'border-b-primary-500 font-bold text-primary-900'
                  : 'text-primary-700 hover:text-primary-900',
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        {search && <div className="ml-auto w-90 min-w-0">{search}</div>}
        {actions && <div className={cn('flex items-center', !search && 'ml-auto')}>{actions}</div>}
      </div>
    </header>
  );
}
