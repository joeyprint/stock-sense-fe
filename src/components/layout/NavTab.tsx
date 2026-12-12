import Link from 'next/link';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import type { NavItem } from './navItems';

type NavTabProps = {
  item: NavItem;
  active: boolean;
  onNavigate?: ComponentProps<typeof Link>['onNavigate'];
  className?: string;
  pillClassName?: string;
};

/** Icon in a pill with its label below: one entry of the tab bar and the nav rail. */
export function NavTab({ item, active, onNavigate, className, pillClassName }: NavTabProps) {
  const { icon: Icon, label, href } = item;
  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group flex flex-col items-center justify-center gap-0.5 rounded-lg text-cap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-700',
        active ? 'font-bold text-primary-900' : 'text-primary-700',
        className,
      )}
    >
      <span
        className={cn(
          'grid h-7 w-13 place-items-center rounded-full transition-colors',
          active ? 'bg-primary-100' : 'group-hover:bg-primary-50',
          pillClassName,
        )}
      >
        <Icon className="size-5.25" aria-hidden />
      </span>
      {label}
    </Link>
  );
}
