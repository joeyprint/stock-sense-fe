import { ChevronLeftIcon } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { iconButtonVariants } from '@/components/ui/IconButton';
import { cn } from '@/lib/utils';
import { HeaderActions } from './HeaderLinks';
import { Logo } from './Logo';
import { SearchLink } from './SearchLink';

type PageProps = {
  title: string;
  /** Set on pages below a menu page: shows a back button, and the title in the phone's top bar. */
  backHref?: string;
  /** Phones and desktop keep the title for screen readers only (Overview). */
  hideTitle?: boolean;
  /** Replaces the phone and tablet header; it must have its own h1 (chat, search). */
  header?: ReactNode;
  children: ReactNode;
};

/**
 * One app page: its header and content. The title sits in the header on tablets and above the
 * content on phones and desktop, so there are two h1 in the HTML and CSS shows one of them.
 */
export function Page({ title, backHref, hideTitle, header, children }: PageProps) {
  return (
    <>
      {header ?? (
        <header className="sticky top-0 z-10 flex h-14 items-center gap-1 border-b border-border bg-white pr-2 pl-3 md:h-18 md:gap-4 md:px-6 xl:hidden">
          {backHref ? (
            <Link
              href={backHref}
              aria-label="ย้อนกลับ"
              className={cn(iconButtonVariants(), '-ml-2 md:-mr-2')}
            >
              <ChevronLeftIcon aria-hidden />
            </Link>
          ) : (
            <div className="flex-1 md:hidden">
              <Logo withName />
            </div>
          )}
          <h1
            className={cn(
              'min-w-0 flex-1 truncate text-sub md:text-h3',
              !backHref && 'hidden md:block',
            )}
          >
            {title}
          </h1>
          <SearchLink className="hidden w-70 md:flex" />
          <HeaderActions />
        </header>
      )}
      {/* Bottom padding keeps the last row clear of the tab bar and the FAB. */}
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-7xl scroll-mt-18 p-4 pb-[calc(var(--tab-bar-height)+6rem)] outline-none md:p-6 md:pb-24 xl:p-8 xl:pb-24"
      >
        <h1
          className={cn(
            'mb-4 text-h3 md:hidden xl:mb-6 xl:block xl:text-h2',
            (backHref || header) && 'hidden',
            hideTitle && 'sr-only',
          )}
        >
          {title}
        </h1>
        {children}
      </main>
    </>
  );
}
