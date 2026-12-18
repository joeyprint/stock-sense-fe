'use client';

import { WatchRow } from '@/components/shared/WatchRow';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

const RISING = [17, 13, 15, 10, 12, 8, 10, 5, 7, 3].map((point) => 20 - point);
const FALLING = [...RISING].reverse();
// Market open, about 11:55 New York: 29 of the day's 78 five-minute closes.
const MORNING = Array.from({ length: 29 }, (_, i) => 10 + i * 0.3 + Math.sin(i / 2) * 1.5);

const SAMPLE_ROWS = {
  AAPL: { name: 'Apple', price: 231.8, change: 0.42, spark: RISING, signal: 'HOLD' },
  GOOGL: {
    name: 'Alphabet',
    price: 176.4,
    change: 0.88,
    spark: MORNING,
    sparkSlots: 78,
    signal: 'ADD',
  },
  MSFT: { name: 'Microsoft', price: 428.15, change: -0.31, spark: FALLING, signal: 'HOLD' },
  AMD: { name: 'AMD', price: 138.2, change: -1.25, spark: FALLING, signal: 'CAUTION' },
  WBA: { name: 'Walgreens', price: 11.45, change: 0, spark: [], status: 'inactive' },
} as const;

type SampleTicker = keyof typeof SAMPLE_ROWS;

/** Sample Watchlist card. Clicks only show a toast here; the real list wires them to routes and the API. */
export function WatchRowDemo({
  tickers,
  pressed,
  className,
}: {
  tickers: SampleTicker[];
  /** Freeze the pressed look on the first row (States tile). */
  pressed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'w-full max-w-sm overflow-hidden rounded-xl border border-primary-100 bg-white',
        className,
      )}
    >
      {tickers.map((ticker, index) => (
        <WatchRow
          key={ticker}
          ticker={ticker}
          {...SAMPLE_ROWS[ticker]}
          href="#example"
          onOpen={() => toast(`เปิดรายละเอียด ${ticker}`)}
          onRemove={() => toast(`ลบ ${ticker} ออกจาก Watchlist แล้ว`)}
          className={pressed && index === 0 ? 'bg-primary-50' : undefined}
        />
      ))}
    </div>
  );
}
