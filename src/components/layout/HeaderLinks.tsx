import { Bell, Search, User } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { iconButtonVariants } from '@/components/ui/IconButton';
import { cn } from '@/lib/utils';

/** Looks like the search field and opens the search page. */
// shortcut: plain link until F2, which puts StockSearch in the top nav and a modal on tablets.
export function SearchLink({ className }: { className?: string }) {
  return (
    <Link
      href="/search"
      className={cn(
        'flex h-12 items-center gap-2 rounded-lg border border-border bg-gray-50 px-3 text-small text-primary-700 hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700',
        className,
      )}
    >
      <Search className="size-4.5" aria-hidden />
      ค้นหาหุ้นหรือ ETF
    </Link>
  );
}

/** Bell that goes to the notifications page. */
function NotificationsLink() {
  return (
    <Link href="/notifications" aria-label="แจ้งเตือน" className={iconButtonVariants()}>
      <Bell aria-hidden />
    </Link>
  );
}

/**
 * Bell and profile. Desktop passes the bell that opens a pop-up. Tablets leave the profile out:
 * the rail already has the portfolio.
 */
export function HeaderActions({ bell = <NotificationsLink /> }: { bell?: ReactNode }) {
  return (
    <div className="flex shrink-0 items-center">
      {bell}
      <Link
        href="/portfolio"
        aria-label="Portfolio ของฉัน"
        className={cn(iconButtonVariants(), 'md:hidden xl:inline-flex')}
      >
        <span className="grid size-8 place-items-center rounded-full bg-primary-100 xl:size-10">
          <User className="size-4.5 xl:size-5" aria-hidden />
        </span>
      </Link>
    </div>
  );
}
