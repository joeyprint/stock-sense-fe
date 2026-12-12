import { StarIcon } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/lib/utils';

type WatchStarProps = {
  symbol: string;
  inWatchlist: boolean;
  onToggle: () => void;
  /** -1 inside a list that keeps focus in its search box. */
  tabIndex?: number;
  className?: string;
};

/** Star that puts a stock on the Watchlist or takes it off. */
export function WatchStar({ symbol, inWatchlist, onToggle, tabIndex, className }: WatchStarProps) {
  return (
    <IconButton
      icon={<StarIcon className={cn(inWatchlist && 'fill-current')} />}
      label={inWatchlist ? `นำ ${symbol} ออกจาก Watchlist` : `เพิ่ม ${symbol} เข้า Watchlist`}
      pressed={inWatchlist}
      onClick={onToggle}
      tabIndex={tabIndex}
      className={cn('cursor-pointer', inWatchlist && 'bg-transparent', className)}
    />
  );
}
