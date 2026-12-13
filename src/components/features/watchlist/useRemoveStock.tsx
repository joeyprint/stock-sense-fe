import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@/components/ui/Toast';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import type { WatchlistItem } from '@/lib/api/watchlist';

/** A stock added back later is a new entry, so it is not mistaken for the removed one. */
const entryOf = ({ symbol, addedAt }: WatchlistItem) => `${symbol} ${addedAt}`;

/**
 * Takes a stock off the list, with "undo". Adding it back would put it last, and the API refuses
 * stocks that stopped trading (404), so it is only hidden at first and really removed once the
 * toast, and its undo, is gone.
 * shortcut: closing the tab within those 6 seconds keeps the stock; leaving Overview and coming back
 * shows it until the toast goes. Remove at once when the API can put it back where it was.
 */
export function useRemoveStock() {
  const [removed, setRemoved] = useState<string[]>([]);
  const toggleWatchlist = useToggleWatchlist();

  const remove = (item: WatchlistItem) => {
    const { symbol } = item;
    const entry = entryOf(item);
    const putBack = () => setRemoved((entries) => entries.filter((other) => other !== entry));
    setRemoved((entries) => [...entries, entry]);
    toast(`ลบ ${symbol} ออกจาก Watchlist แล้ว`, {
      icon: <CheckIcon aria-hidden />,
      action: { label: 'เลิกทำ', onClick: putBack },
      onClose: () =>
        toggleWatchlist({ symbol, inWatchlist: false, quiet: true, onFailed: putBack }),
    });
  };
  const isRemoved = (item: WatchlistItem) => removed.includes(entryOf(item));
  return { isRemoved, remove };
}
