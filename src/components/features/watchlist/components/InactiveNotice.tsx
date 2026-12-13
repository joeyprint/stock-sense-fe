import { InfoIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Says the Watchlist holds stocks that stopped trading. Gray: nothing is wrong. Nothing to show at 0. */
export function InactiveNotice({ count, className }: { count: number; className?: string }) {
  if (count === 0) return null;
  return (
    <p
      role="note"
      className={cn(
        'flex gap-3 rounded-lg bg-gray-100 px-4 py-3 text-small text-gray-800',
        className,
      )}
    >
      <InfoIcon className="mt-0.5 size-4.5 shrink-0" aria-hidden />
      มี {count} หุ้นใน Watchlist ที่หยุดซื้อขายแล้ว ลบออกได้เลย หรือเก็บไว้ก่อนก็ได้
    </p>
  );
}
