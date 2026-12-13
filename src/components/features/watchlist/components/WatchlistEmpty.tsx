import Link from 'next/link';
import type { ReactNode } from 'react';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';

const STARTERS = ['VOO', 'QQQM', 'AAPL'];

/** New user (Hi-fi S1): one way to add a stock, and a few to look at first. */
export function WatchlistEmpty({ addStock }: { addStock: ReactNode }) {
  return (
    <EmptyState
      illustration="watchlist"
      title="Watchlist ยังว่างอยู่"
      description="เพิ่มหุ้นหรือ ETF ที่สนใจ เพื่อดูราคาและกราฟทุกวัน"
      headingLevel={3}
      action={
        <>
          {addStock}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-cap text-muted-foreground">ลองเริ่มจาก</span>
            {STARTERS.map((symbol) => (
              <Link
                key={symbol}
                href={`/stocks/${symbol}`}
                // after: a 48px tall target around the 32px chip.
                className="relative rounded-full after:absolute after:inset-x-0 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                <Chip className="h-8 border-primary-100 bg-primary-100 px-3 hover:bg-primary-200">
                  {symbol}
                </Chip>
              </Link>
            ))}
          </div>
        </>
      }
    />
  );
}
