'use client';

import { Combobox } from '@/components/ui/Combobox';
import type { SearchStatus } from '@/components/ui/ComboboxPanel';
import type { components } from '@/lib/api/schema';

export type StockOption = Pick<components['schemas']['SearchItem'], 'symbol' | 'name' | 'exchange'>;

type StockSearchProps = {
  value: string;
  onValueChange: (value: string) => void;
  /** From useStocksSearch in the container (debounce and fetching live there). */
  results: StockOption[];
  status: SearchStatus;
  onSelect: (stock: StockOption) => void;
  recent?: string[];
  autoFocus?: boolean;
  className?: string;
};

/** Stock search for the search sheet and the desktop nav: Combobox with stock rows and wording. */
export function StockSearch({ results, onSelect, ...props }: StockSearchProps) {
  const options = results.map((stock) => ({
    value: stock.symbol,
    label: stock.symbol,
    description: `${stock.name} · ${stock.exchange}`,
  }));
  return (
    <Combobox
      {...props}
      label="ค้นหาหุ้น"
      placeholder="ค้นหาหุ้นหรือ ETF"
      emptyHint="ลองพิมพ์ชื่อบริษัทหรือสัญลักษณ์ใหม่"
      results={options}
      onSelect={(option) => {
        const stock = results.find((item) => item.symbol === option.value);
        if (stock) onSelect(stock);
      }}
    />
  );
}
