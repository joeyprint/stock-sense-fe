'use client';

import { SearchIcon } from 'lucide-react';
import Link from 'next/link';
import { useSearchModal } from '@/components/features/search/containers/SearchModal';
import { cn } from '@/lib/utils';
import { SEARCH_PAGE } from './navItems';

/** Tablet header: looks like the search field and opens the search modal. */
export function SearchLink({ className }: { className?: string }) {
  const { openSearch } = useSearchModal();
  return (
    <Link
      href={SEARCH_PAGE}
      onNavigate={(event) => {
        if (!openSearch) return;
        event.preventDefault();
        openSearch();
      }}
      className={cn(
        'flex h-12 items-center gap-2 rounded-lg border border-border bg-gray-50 px-3 text-small text-primary-700 hover:border-primary-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700',
        className,
      )}
    >
      <SearchIcon className="size-4.5" aria-hidden />
      ค้นหาหุ้นหรือ ETF
    </Link>
  );
}
