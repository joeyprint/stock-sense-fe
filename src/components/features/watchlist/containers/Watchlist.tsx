'use client';

import { useEffect } from 'react';
import { WatchColumns } from '@/components/shared/WatchColumns';
import { WatchRowSkeleton } from '@/components/shared/WatchRowSkeleton';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useWatchlist } from '@/hooks/queries/useWatchlist';
import { useInView } from '@/hooks/useInView';
import { WatchlistEmpty } from '../components/WatchlistEmpty';
import { WatchlistRows } from '../components/WatchlistRows';
import { AddStockLink } from './AddStockLink';

/** The Watchlist on Overview: a list on phones, a table inside a card from tablet up. */
export function Watchlist() {
  const {
    data,
    isPending,
    isFetching,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useWatchlist();
  const { ref: listEndRef, inView } = useInView();
  const items = data?.pages.flatMap((page) => page.items) ?? [];
  const isEmpty = !!data && items.length === 0 && !hasNextPage;

  // Waits for a running refresh: asking for the next page would cancel it.
  const canLoadMore = inView && hasNextPage && !isFetching && !isFetchNextPageError;
  const pageCount = data?.pages.length;
  useEffect(() => {
    if (canLoadMore) void fetchNextPage();
    // pageCount: a page that arrives before React shows "fetching" leaves canLoadMore unchanged.
  }, [canLoadMore, pageCount, fetchNextPage]);

  return (
    <section
      aria-labelledby="watchlist"
      className="md:rounded-xl md:border md:border-border md:bg-card md:p-6 md:shadow-card"
    >
      <header className="mb-2 flex min-h-12 items-center justify-between gap-4">
        <h2 id="watchlist" className="text-sub">
          Watchlist
        </h2>
        {items.length > 0 && (
          <AddStockLink
            label="เพิ่มหุ้น"
            variant="outlined"
            className="max-md:border-transparent max-md:bg-transparent max-md:px-0 max-md:text-small"
          />
        )}
      </header>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card md:rounded-none md:border-0 md:shadow-none">
        {(isPending || items.length > 0) && <WatchColumns />}
        {isPending && (
          <div role="status" aria-busy className="divide-y divide-primary-100">
            <span className="sr-only">กำลังโหลด Watchlist</span>
            {Array.from({ length: 4 }, (_, index) => (
              <WatchRowSkeleton key={index} />
            ))}
          </div>
        )}
        {!data && !isPending && (
          <EmptyState
            illustration="search"
            title="โหลด Watchlist ไม่ได้"
            description="เช็กอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง"
            headingLevel={3}
            action={
              <Button
                variant="outlined"
                size="lg"
                loading={isFetching}
                onClick={() => void refetch()}
              >
                ลองใหม่
              </Button>
            }
          />
        )}
        {isEmpty && <WatchlistEmpty addStock={<AddStockLink label="เพิ่มหุ้นตัวแรก" />} />}
        {items.length > 0 && <WatchlistRows items={items} />}
        {hasNextPage && (
          <div ref={listEndRef} className="border-t border-primary-100">
            {isFetchNextPageError ? (
              <p className="flex min-h-16 items-center justify-between gap-3 px-4 text-small">
                โหลดหุ้นที่เหลือไม่ได้
                <Button
                  variant="text"
                  loading={isFetchingNextPage}
                  onClick={() => void fetchNextPage()}
                >
                  ลองใหม่
                </Button>
              </p>
            ) : (
              <div role="status" aria-busy>
                <span className="sr-only">กำลังโหลดหุ้นเพิ่ม</span>
                <WatchRowSkeleton />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
