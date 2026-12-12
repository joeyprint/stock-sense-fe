import { Skeleton } from '@/components/ui/Skeleton';
import type { StockSearchItem } from '@/lib/api/stocks';

/** Same line heights as StockHeader (20, 40, 24, 24), so nothing jumps when the price arrives. */
export function StockHeaderSkeleton({ stock }: { stock?: StockSearchItem }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex min-w-0 flex-col">
        {stock ? (
          <p className="truncate text-cap text-muted-foreground">
            {stock.exchange} · {stock.name}
          </p>
        ) : (
          <Skeleton width={144} className="my-1" />
        )}
        <Skeleton variant="rect" width={160} height={32} className="my-1" />
        <Skeleton width={176} className="my-1.5" />
        <Skeleton width={208} height={16} className="mt-3 mb-1" />
      </div>
      <Skeleton variant="rect" width={48} height={48} className="shrink-0 rounded-lg" />
    </div>
  );
}
