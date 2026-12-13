import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@/components/ui/Toast';
import { useToggleWatchlist } from '@/hooks/queries/useToggleWatchlist';
import type { WatchlistItem } from '@/lib/api/watchlist';

/**
 * Takes a stock that stopped trading off the list, with "undo". The API refuses to add such a stock
 * back (404), so it is only hidden at first and really removed once the toast, and its undo, is gone.
 * shortcut: closing the tab within those 6 seconds keeps the stock; leaving Overview and coming back
 * shows it until the toast goes. Remove at once when the API can add it back.
 */
export function useRemoveInactive() {
  const [removed, setRemoved] = useState<string[]>([]);
  const toggleWatchlist = useToggleWatchlist();
  const putBack = (symbol: string) =>
    setRemoved((symbols) => symbols.filter((removedSymbol) => removedSymbol !== symbol));

  const remove = (symbol: string) => {
    setRemoved((symbols) => [...symbols, symbol]);
    toast(`ลบ ${symbol} ออกจาก Watchlist แล้ว`, {
      icon: <CheckIcon aria-hidden />,
      action: { label: 'เลิกทำ', onClick: () => putBack(symbol) },
      onClose: () =>
        toggleWatchlist(
          { symbol, inWatchlist: false, quiet: true },
          { onError: () => putBack(symbol) },
        ),
    });
  };
  // Only while inactive: the stock may trade again and be added back later.
  const isRemoved = ({ symbol, active }: WatchlistItem) => !active && removed.includes(symbol);
  return { isRemoved, remove };
}
