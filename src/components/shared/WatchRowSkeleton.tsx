import { Skeleton } from '@/components/ui/Skeleton';

/** A WatchRow that is still loading: same height and columns, so nothing moves when it arrives. */
export function WatchRowSkeleton({ withSignal = false }: { withSignal?: boolean }) {
  return (
    <div className="@container flex h-16 items-center gap-3 px-4">
      <div className="min-w-0 flex-1">
        <Skeleton lines={2} width={64} />
      </div>
      <div className="shrink-0 @max-[19rem]:hidden @lg:flex-1">
        <Skeleton variant="rect" width={64} height={24} />
      </div>
      <div className="w-18 shrink-0 space-y-2 @lg:flex @lg:w-1/2 @lg:space-y-0">
        <div className="flex-1">
          <Skeleton width={64} className="ml-auto" />
        </div>
        <div className="flex-1">
          <Skeleton width={48} className="ml-auto" />
        </div>
      </div>
      {withSignal && (
        <div className="w-19 shrink-0">
          <Skeleton variant="rect" width={64} height={24} className="ml-auto rounded-full" />
        </div>
      )}
    </div>
  );
}
