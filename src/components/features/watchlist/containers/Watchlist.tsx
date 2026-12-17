'use client';

import { ArrowDownUpIcon, CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WatchColumns } from '@/components/shared/WatchColumns';
import { WatchRowSkeleton } from '@/components/shared/WatchRowSkeleton';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { closeToast } from '@/components/ui/Toast';
import { useReorderWatchlist } from '@/hooks/queries/useReorderWatchlist';
import { useWatchlist } from '@/hooks/queries/useWatchlist';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useInView } from '@/hooks/useInView';
import type { WatchlistItem } from '@/lib/api/watchlist';
import { InactiveNotice } from '../components/InactiveNotice';
import { InactiveStockSheet } from '../components/InactiveStockSheet';
import { WatchlistEmpty } from '../components/WatchlistEmpty';
import { WatchlistMore } from '../components/WatchlistMore';
import { WatchlistOrder } from '../components/WatchlistOrder';
import { WatchlistRows } from '../components/WatchlistRows';
import { useRemoveStock } from '../useRemoveStock';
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
  const { isRemoved, remove } = useRemoveStock();
  const { mutate: saveOrder, isPending: isSavingOrder } = useReorderWatchlist();
  const ordering = useDisclosure();
  const inactiveSheet = useDisclosure();
  // Stays set while the sheet slides away.
  const [inactiveStock, setInactiveStock] = useState<WatchlistItem>();
  const items = data?.pages.flatMap((page) => page.items).filter((item) => !isRemoved(item)) ?? [];
  const isDelayed = items.length > 0 && !!data?.pages.some(({ source }) => source.delayed);
  const isEmpty = !!data && items.length === 0 && !hasNextPage;
  // Another tab can shrink the list meanwhile: one stock has nothing to order.
  const isOrdering = ordering.isOpen && items.length > 1;

  // Waits for a running refresh: asking for the next page would cancel it.
  // Ordering needs the whole list: the API takes every symbol or none.
  const canLoadMore = (inView || isOrdering) && hasNextPage && !isFetching && !isFetchNextPageError;
  const pageCount = data?.pages.length;
  useEffect(() => {
    if (canLoadMore) void fetchNextPage();
    // pageCount: a page that arrives before React shows "fetching" leaves canLoadMore unchanged.
  }, [canLoadMore, pageCount, fetchNextPage]);

  const startOrdering = () => {
    if (items.length < 2) return;
    // Ends a removal that could still be undone: the server counts that stock until then.
    closeToast();
    ordering.open();
  };

  return (
    <section
      aria-labelledby="watchlist"
      className="md:rounded-xl md:border md:border-border md:bg-card md:p-6 md:shadow-card"
    >
      <header className="mb-2 flex min-h-12 items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-2">
          <h2 id="watchlist" className="text-sub">
            Watchlist
          </h2>
          {isDelayed && <Chip color="warning">ล่าช้า 15 นาที</Chip>}
        </div>
        {items.length > 0 && (
          <div className="flex items-center gap-4 md:gap-2">
            {items.length > 1 && (
              // One button for both, so it keeps the keyboard focus.
              <Button
                variant="text"
                size="lg"
                className="max-md:px-0 max-md:text-small"
                icon={isOrdering ? <CheckIcon /> : <ArrowDownUpIcon />}
                loading={isSavingOrder}
                onClick={isOrdering ? ordering.close : startOrdering}
              >
                {isOrdering ? 'เสร็จ' : 'จัดเรียง'}
              </Button>
            )}
            {!isOrdering && (
              <AddStockLink
                label="เพิ่มหุ้น"
                variant="outlined"
                className="max-md:border-transparent max-md:bg-transparent max-md:px-0 max-md:text-small"
              />
            )}
          </div>
        )}
      </header>
      <InactiveNotice count={items.filter(({ active }) => !active).length} className="mb-4" />
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card md:rounded-none md:border-0 md:shadow-none">
        {(isPending || (items.length > 0 && !isOrdering)) && <WatchColumns withSignal />}
        {isPending && (
          <div role="status" aria-busy className="divide-y divide-primary-100">
            <span className="sr-only">กำลังโหลด Watchlist</span>
            {Array.from({ length: 4 }, (_, index) => (
              <WatchRowSkeleton key={index} withSignal />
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
        {isOrdering && (
          <WatchlistOrder
            items={items}
            disabled={hasNextPage}
            onReorder={(symbols, onFailed) => saveOrder(symbols, { onError: onFailed })}
          />
        )}
        {items.length > 0 && !isOrdering && (
          <WatchlistRows
            items={items}
            onOpenInactive={(item) => {
              setInactiveStock(item);
              inactiveSheet.open();
            }}
            onRemove={remove}
            onLongPress={startOrdering}
          />
        )}
        {hasNextPage && (
          <div ref={listEndRef} className="border-t border-primary-100">
            <WatchlistMore
              failed={isFetchNextPageError}
              loading={isFetchingNextPage}
              onRetry={() => void fetchNextPage()}
            />
          </div>
        )}
      </div>
      {inactiveStock && (
        <InactiveStockSheet
          symbol={inactiveStock.symbol}
          name={inactiveStock.name}
          open={inactiveSheet.isOpen}
          onClose={inactiveSheet.close}
          onRemove={() => {
            inactiveSheet.close();
            remove(inactiveStock);
          }}
        />
      )}
    </section>
  );
}
