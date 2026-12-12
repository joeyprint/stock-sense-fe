'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { StockAutocomplete } from '@/components/shared/StockAutocomplete';
import { useStocksSearch } from '@/hooks/queries/useStocksSearch';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import { useRecentSearches } from '@/hooks/useRecentSearches';
import { useSlashShortcut } from '@/hooks/useSlashShortcut';

/** Search box in the desktop top nav: suggestions under the box, "/" to jump to it. */
export function NavSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const { results, status } = useStocksSearch(query);
  const { recent, addRecent } = useRecentSearches();
  const toggleWatchlist = useToggleWatchlist();
  useSlashShortcut(inputRef);

  return (
    <StockAutocomplete
      inputRef={inputRef}
      value={query}
      onValueChange={setQuery}
      results={results}
      status={status}
      recent={recent}
      onToggleStar={({ symbol, inWatchlist }) =>
        toggleWatchlist({ symbol, inWatchlist: !inWatchlist })
      }
      hint={
        <kbd aria-hidden className="rounded-sm border border-border px-1 text-cap">
          /
        </kbd>
      }
      onSelect={({ symbol }) => {
        addRecent(symbol);
        setQuery('');
        inputRef.current?.blur();
        router.push(`/stocks/${symbol}`);
      }}
    />
  );
}
