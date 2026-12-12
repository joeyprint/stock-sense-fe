'use client';

import { TrendingUpIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NAV } from '../nav';

/** Sidebar on desktop, a scrolling strip on mobile. Unbuilt pages show as muted text. */
export function LibraryNav({ pathname }: { pathname?: string }) {
  return (
    <aside className="sticky top-0 z-10 border-b border-border bg-card lg:h-dvh lg:overflow-y-auto lg:border-r lg:border-b-0">
      <div className="flex items-center gap-3 px-4 pt-3 lg:px-6 lg:pt-8">
        <span className="grid size-9 place-items-center rounded-lg bg-primary-500 text-primary-900">
          <TrendingUpIcon className="size-5" aria-hidden />
        </span>
        <div>
          <p className="text-small font-bold">StockSense</p>
          <p className="text-cap text-muted-foreground">Design System · local เท่านั้น</p>
        </div>
      </div>
      <nav
        aria-label="Component library"
        className="flex gap-1 overflow-x-auto px-2 py-2 lg:mt-6 lg:flex-col lg:gap-0 lg:px-3"
      >
        {NAV.map(({ group, items }) => (
          <div key={group} className="flex shrink-0 items-center gap-1 lg:mb-4 lg:block">
            <p className="hidden px-3 pb-1 text-cap font-bold tracking-wider text-gray-600 uppercase lg:block">
              {group}
            </p>
            {items.map(({ label, href, heading }) =>
              heading ? (
                <p
                  key={label}
                  className="hidden px-3 pt-2 pb-1 text-cap font-bold text-primary-700 lg:block"
                >
                  {label}
                </p>
              ) : href ? (
                <Link
                  key={label}
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={cn(
                    'block shrink-0 rounded-lg px-3 py-2 text-small font-bold lg:py-1.5 text-muted-foreground hover:bg-accent hover:text-foreground',
                    pathname === href && 'bg-primary-50 text-foreground',
                  )}
                >
                  {label}
                </Link>
              ) : (
                <span
                  key={label}
                  className="hidden shrink-0 px-3 py-1.5 text-small text-gray-500 lg:block"
                  title="ออกแบบแล้วใน Hi-fi ยังไม่ได้ทำ"
                >
                  {label}
                </span>
              ),
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

/** Reads the URL for the active item; render inside <Suspense fallback={<LibraryNav />}> (Cache Components). */
export function ActiveLibraryNav() {
  return <LibraryNav pathname={usePathname()} />;
}
