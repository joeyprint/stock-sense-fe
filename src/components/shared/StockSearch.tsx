'use client';

import { ArrowDown, ArrowUp } from 'lucide-react';
import type { ReactNode, Ref } from 'react';
import { Combobox } from '@/components/ui/Combobox';
import type { SearchStatus } from '@/components/ui/ComboboxPanel';
import { MAX_QUERY_LENGTH, type StockSearchItem } from '@/lib/api/stocks';

export type StockOption = Pick<StockSearchItem, 'symbol' | 'name' | 'exchange'>;

type StockSearchProps = {
  value: string;
  onValueChange: (value: string) => void;
  /** From useStocksSearch in the container (debounce and fetching live there). */
  results: StockOption[];
  status: SearchStatus;
  onSelect: (stock: StockOption) => void;
  recent?: string[];
  hint?: ReactNode;
  inputRef?: Ref<HTMLInputElement>;
  className?: string;
};

/** Stock search in the desktop nav: Combobox with stock rows and wording. */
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
        const stock = results.find((item) => item.symbol === option.value);
        if (stock) onSelect(stock);
      }}
    />
  );
}
