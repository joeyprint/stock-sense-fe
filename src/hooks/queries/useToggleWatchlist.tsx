import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { CheckIcon } from 'lucide-react';
import { toast } from '@/components/ui/Toast';
import { ApiError } from '@/lib/api/client';
import type { StockSearchPage } from '@/lib/api/stocks';
import { addToWatchlist, removeFromWatchlist } from '@/lib/api/watchlist';
import { STOCKS_SEARCH_KEY } from './useStocksSearch';

export const WATCHLIST_KEY = ['watchlist'];
const TOGGLE_KEY = ['toggle-watchlist'];

type Toggle = {
  symbol: string;
  /** true adds the stock, false removes it. */
  inWatchlist: boolean;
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
      // A search still on its way would bring the old star back.
      await queryClient.cancelQueries({ queryKey: STOCKS_SEARCH_KEY });
      setStar(queryClient, toggle);
    },
    onSuccess: (_, { symbol, inWatchlist }) =>
      toast(inWatchlist ? `เพิ่ม ${symbol} เข้า Watchlist` : `ลบ ${symbol} ออกจาก Watchlist`, {
        icon: <CheckIcon aria-hidden />,
      }),
    onError: (error, toggle) => {
      setStar(queryClient, { ...toggle, inWatchlist: !toggle.inWatchlist });
      toast(errorMessage(error, toggle));
    },
    onSettled: () => {
      // Only after the last tap: an earlier refresh would undo stars still being saved.
      if (queryClient.isMutating({ mutationKey: TOGGLE_KEY }) > 1) return;
      void queryClient.invalidateQueries({ queryKey: STOCKS_SEARCH_KEY });
      void queryClient.invalidateQueries({ queryKey: WATCHLIST_KEY });
    },
  });
  return mutate;
}
