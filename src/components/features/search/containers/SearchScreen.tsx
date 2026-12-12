'use client';

import { ArrowLeftIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Page } from '@/components/layout/Page';
import { iconButtonVariants } from '@/components/ui/IconButton';
import { StockSearchField } from '../components/StockSearchField';
import { SearchResults } from './SearchResults';

/** Full-screen search: the search tab on phones. The box stays on top while the results scroll. */
export function SearchScreen() {
  const [query, setQuery] = useState('');
  return (
    <Page
      title="ค้นหา"
      hideTitle
      header={
        <header className="sticky top-0 z-8 border-b border-border bg-white xl:top-(--top-nav-height)">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-1 pr-4 pl-1 md:px-6 xl:px-8">
            <h1 className="sr-only xl:hidden">ค้นหา</h1>
            <Link href="/" aria-label="ย้อนกลับ" className={iconButtonVariants()}>
              <ArrowLeftIcon aria-hidden />
            </Link>
            <StockSearchField
              value={query}
              onValueChange={setQuery}
              autoFocus
              className="min-w-0 flex-1"
            />
          </div>
        </header>
      }
    >
      <SearchResults
        query={query}
        onQueryChange={setQuery}
        listClassName="rounded-xl border border-border bg-white px-4 shadow-card"
      />
    </Page>
  );
}
