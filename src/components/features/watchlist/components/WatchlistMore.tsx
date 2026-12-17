import { WatchRowSkeleton } from '@/components/shared/WatchRowSkeleton';
import { Button } from '@/components/ui/Button';

type WatchlistMoreProps = { failed: boolean; loading: boolean; onRetry: () => void };

/** Last row while there are more stocks to load, or when loading them failed. */
export function WatchlistMore({ failed, loading, onRetry }: WatchlistMoreProps) {
  if (failed) {
    return (
      <p className="flex min-h-16 items-center justify-between gap-3 px-4 text-small">
        โหลดหุ้นที่เหลือไม่ได้
        <Button variant="text" size="lg" loading={loading} onClick={onRetry}>
          ลองใหม่
        </Button>
      </p>
    );
  }
  return (
    <div role="status" aria-busy>
      <span className="sr-only">กำลังโหลดหุ้นเพิ่ม</span>
      <WatchRowSkeleton withSignal />
    </div>
  );
}
