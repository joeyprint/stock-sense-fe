import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { CheckIcon } from 'lucide-react';
import { toast } from '@/components/ui/Toast';
import { ApiError } from '@/lib/api/client';
import type { StockDetails, StockSearchPage } from '@/lib/api/stocks';
import { addToWatchlist, removeFromWatchlist } from '@/lib/api/watchlist';
import { INSIGHTS_KEY } from './useInsights';
import { STOCK_DETAILS_KEY } from './useStock';
import { STOCKS_SEARCH_KEY } from './useStocksSearch';
import { WATCHLIST_KEY } from './useWatchlist';

const TOGGLE_KEY = ['toggle-watchlist'];
/** Cached answers that carry a star. */
const STAR_KEYS = [STOCKS_SEARCH_KEY, STOCK_DETAILS_KEY];

type Toggle = {
  symbol: string;
  /** true adds the stock, false removes it. */
  inWatchlist: boolean;
  /** No toast on success, when the user has already been told. */
  quiet?: boolean;
  /** Runs for every failed change; mutate's own onError is skipped once another tap follows. */
  onFailed?: () => void;
};

function setStar(queryClient: QueryClient, { symbol, inWatchlist }: Toggle) {
  queryClient.setQueriesData<StockSearchPage>(
    { queryKey: STOCKS_SEARCH_KEY },
    (page) =>
      page && {
        ...page,
        items: page.items.map((item) => (item.symbol === symbol ? { ...item, inWatchlist } : item)),
      },
  );
  queryClient.setQueryData<StockDetails>(
    [...STOCK_DETAILS_KEY, symbol],
    (stock) => stock && { ...stock, inWatchlist },
  );
}

function errorMessage(error: Error, { symbol, inWatchlist }: Toggle) {
  if (error instanceof ApiError && error.code === 'WATCHLIST_FULL') {
    return 'Watchlist ครบ 50 ตัวแล้ว ลบตัวอื่นก่อนเพิ่มใหม่';
  }
  return inWatchlist ? `เพิ่ม ${symbol} ไม่สำเร็จ ลองใหม่อีกครั้ง` : `ลบ ${symbol} ไม่สำเร็จ ลองใหม่อีกครั้ง`;
}

/** Watchlist star: changes on screen at once, then on the server; goes back if the server refuses. */
export function useToggleWatchlist() {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationKey: TOGGLE_KEY,
    // One at a time, in the order tapped: add then remove must not reach the server swapped.
    scope: { id: 'watchlist' },
    mutationFn: async ({ symbol, inWatchlist }: Toggle) => {
      if (inWatchlist) await addToWatchlist(symbol);
      else await removeFromWatchlist(symbol);
    },
    onMutate: async (toggle) => {
      // An answer still on its way would bring the old star back.
      await Promise.all(STAR_KEYS.map((queryKey) => queryClient.cancelQueries({ queryKey })));
      setStar(queryClient, toggle);
    },
    onSuccess: (_, { symbol, inWatchlist, quiet }) => {
      if (quiet) return;
      toast(inWatchlist ? `เพิ่ม ${symbol} เข้า Watchlist` : `ลบ ${symbol} ออกจาก Watchlist`, {
        icon: <CheckIcon aria-hidden />,
      });
    },
    onError: (error, toggle) => {
      setStar(queryClient, { ...toggle, inWatchlist: !toggle.inWatchlist });
      toggle.onFailed?.();
      toast(errorMessage(error, toggle));
    },
    onSettled: () => {
      // Only after the last tap: an earlier refresh would undo stars still being saved.
      if (queryClient.isMutating({ mutationKey: TOGGLE_KEY }) > 1) return;
      // Insights only cover stocks in the Watchlist.
      for (const queryKey of [...STAR_KEYS, WATCHLIST_KEY, INSIGHTS_KEY]) {
        void queryClient.invalidateQueries({ queryKey });
      }
    },
  });
  return mutate;
}
