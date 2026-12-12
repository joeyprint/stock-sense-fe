import { BellIcon, UserIcon } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { iconButtonVariants } from '@/components/ui/IconButton';
import { cn } from '@/lib/utils';

/** Bell that goes to the notifications page. */
function NotificationsLink() {
  return (
    <Link href="/notifications" aria-label="แจ้งเตือน" className={iconButtonVariants()}>
      <BellIcon aria-hidden />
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
          <UserIcon className="size-4.5 xl:size-5" aria-hidden />
        </span>
      </Link>
    </div>
  );
}
