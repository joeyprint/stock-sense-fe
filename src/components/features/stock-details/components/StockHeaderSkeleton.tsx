import { Skeleton } from '@/components/ui/Skeleton';

/** Same line heights as StockHeader (20, 40, 24, 24), so nothing jumps when the price arrives. */
export function StockHeaderSkeleton() {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col">
        <Skeleton width={144} className="my-1" />
        <Skeleton variant="rect" width={160} height={32} className="my-1" />
        <Skeleton width={176} className="my-1.5" />
        <Skeleton width={208} height={16} className="mt-3 mb-1" />
      </div>
      <Skeleton variant="rect" width={48} height={48} className="rounded-lg" />
    </div>
  );
}
