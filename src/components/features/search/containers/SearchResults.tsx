'use client';

import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useStocksSearch } from '@/hooks/queries/useStocksSearch';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import { useRecentSearches } from '@/hooks/useRecentSearches';
import { RecentSearches } from '../components/RecentSearches';
import { StockResultList } from '../components/StockResultList';

type SearchResultsProps = {
  query: string;
  onQueryChange: (query: string) => void;
  /** Called when a result is opened, e.g. to close the modal. */
  onOpen?: () => void;
  /** Box around the rows on pages that aren't white. */
  listClassName?: string;
};

/** Everything under the search box on phones and tablets: recent searches, then results or why there are none. */
export function SearchResults({ query, onQueryChange, onOpen, listClassName }: SearchResultsProps) {
  const { results, status, retry } = useStocksSearch(query);
  const { recent, addRecent } = useRecentSearches();
  const toggleWatchlist = useToggleWatchlist();
  const found = status === 'success' && results.length > 0;

  return (
    <div className="flex flex-col gap-4">
      <RecentSearches recent={recent} onPick={onQueryChange} />
      <p aria-live="polite" className="sr-only">
        {status === 'success' && `พบ ${results.length} รายการ`}
      </p>
      {status === 'idle' && recent.length === 0 && (
        <EmptyState
          illustration="search-start"
          title="ค้นหาหุ้นหรือ ETF"
          description="พิมพ์ชื่อบริษัทหรือสัญลักษณ์ เช่น “Nvidia” หรือ “NVDA”"
        />
      )}
      {(status === 'loading' || found) && (
        <section aria-labelledby="search-results" aria-busy={status === 'loading'}>
          <h2 id="search-results" className="mb-2 text-cap font-bold text-muted-foreground">
            ผลการค้นหา
          </h2>
          {found ? (
            <>
              <StockResultList
                stocks={results}
                className={listClassName}
                onToggleStar={({ symbol, inWatchlist }) =>
                  toggleWatchlist({ symbol, inWatchlist: !inWatchlist })
                }
                onOpen={(symbol) => {
                  addRecent(symbol);
                  onOpen?.();
                }}
              />
              <p className="mt-4 text-cap text-muted-foreground">
                แตะดาวเพื่อเพิ่มเข้า Watchlist · แตะชื่อเพื่อดูกราฟ
              </p>
            </>
          ) : (
            <div role="status" aria-label="กำลังค้นหา" className={listClassName}>
              {['w-1/2', 'w-2/3', 'w-2/5'].map((width) => (
                <div key={width} className="flex h-16 flex-col justify-center gap-2">
                  <Skeleton width={56} />
                  <Skeleton className={width} />
                </div>
              ))}
            </div>
          )}
        </section>
      )}
      {status === 'success' && !found && (
        <EmptyState
          illustration="search"
          title={`ไม่พบ “${query.trim()}”`}
          description="ลองเช็กตัวสะกด หรือค้นด้วยชื่อบริษัท เช่น “Nvidia”"
          className="wrap-anywhere"
        />
      )}
      {status === 'error' && (
        <EmptyState
          illustration="search"
          title="ค้นหาไม่ได้ตอนนี้"
          description="เช็กอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง"
          action={
            <Button variant="outlined" size="lg" onClick={retry}>
              ลองใหม่
            </Button>
          }
        />
      )}
    </div>
  );
}
