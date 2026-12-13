import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from '@/components/ui/Toast';
import { ApiError } from '@/lib/api/client';
import { saveWatchlistOrder } from '@/lib/api/watchlist';
import { WATCHLIST_KEY } from './useWatchlist';

const REORDER_KEY = ['reorder-watchlist'];

/** Saves the order of the whole Watchlist. Pending until the list on screen has the new order too. */
export function useReorderWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: REORDER_KEY,
    // Same queue as adding and removing: the symbols sent must match the list at that moment.
    scope: { id: 'watchlist' },
    mutationFn: saveWatchlistOrder,
    onError: (error) => {
      const changedElsewhere =
        error instanceof ApiError && error.details?.some(({ reason }) => reason === 'MISMATCH');
      toast(
        changedElsewhere
          ? 'Watchlist ถูกแก้จากที่อื่น โหลดใหม่ให้แล้ว ลองเรียงอีกครั้ง'
          : 'บันทึกลำดับไม่สำเร็จ ลองใหม่อีกครั้ง',
      );
    },
    onSettled: () => {
      // Only after the last move: an earlier refresh would bring back an order already replaced.
      if (queryClient.isMutating({ mutationKey: REORDER_KEY }) > 1) return;
      return queryClient.invalidateQueries({ queryKey: WATCHLIST_KEY });
    },
  });
}
