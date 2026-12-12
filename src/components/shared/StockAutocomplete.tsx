'use client';

import { ArrowDown, ArrowUp } from 'lucide-react';
import type { ReactNode, Ref } from 'react';
import { Autocomplete } from '@/components/ui/Autocomplete';
import type { SearchStatus } from '@/components/ui/AutocompletePanel';
import { MAX_QUERY_LENGTH, type StockSearchItem } from '@/lib/api/stocks';
import { WatchStar } from './WatchStar';

export type StockOption = Pick<StockSearchItem, 'symbol' | 'name' | 'exchange'> &
  Partial<Pick<StockSearchItem, 'inWatchlist'>>;

type StockAutocompleteProps = {
  value: string;
  onValueChange: (value: string) => void;
  /** From useStocksSearch in the container (debounce and fetching live there). */
  results: StockOption[];
  status: SearchStatus;
  onSelect: (stock: StockOption) => void;
  /** Shows the Watchlist star on every row. */
  onToggleStar?: (stock: StockOption) => void;
  recent?: string[];
  hint?: ReactNode;
  inputRef?: Ref<HTMLInputElement>;
  className?: string;
};

/** Stock search in the desktop nav: Autocomplete with stock rows and wording. */
export function StockAutocomplete({
  results,
  onSelect,
  onToggleStar,
  ...props
}: StockAutocompleteProps) {
  const findStock = (symbol: string) => results.find((stock) => stock.symbol === symbol);
  const options = results.map((stock) => ({
    value: stock.symbol,
    label: stock.symbol,
    description: `${stock.name} · ${stock.exchange}`,
  }));
  return (
    <Autocomplete
      {...props}
      label="ค้นหาหุ้น"
      placeholder="ค้นหาหุ้นหรือ ETF"
      maxLength={MAX_QUERY_LENGTH}
      highlightFirst
      footer={
        <span className="flex items-center [&_svg]:size-3">
          <ArrowUp aria-label="ลูกศรขึ้น" />
          <ArrowDown aria-label="ลูกศรลง" />
          &nbsp;เลือก · Enter เปิดกราฟ · Esc ปิด
        </span>
      }
      emptyHint="ลองพิมพ์ชื่อบริษัทหรือสัญลักษณ์ใหม่"
      results={options}
      onSelect={(option) => {
        const stock = findStock(option.value);
        if (stock) onSelect(stock);
      }}
      renderAction={
        onToggleStar &&
        ((option) => {
          const stock = findStock(option.value);
          if (!stock) return null;
          return (
            <WatchStar
              symbol={stock.symbol}
              inWatchlist={!!stock.inWatchlist}
              onToggle={() => onToggleStar(stock)}
              tabIndex={-1}
              className="size-10"
            />
          );
        })
      }
    />
  );
}
