import type { Ref } from 'react';
import { SearchField } from '@/components/ui/SearchField';
import { MAX_QUERY_LENGTH } from '@/lib/api/stocks';

type StockSearchFieldProps = {
  value: string;
  onValueChange: (value: string) => void;
  autoFocus?: boolean;
  ref?: Ref<HTMLInputElement>;
  className?: string;
};

/** Search box above a result list (phones and tablets). */
export function StockSearchField(props: StockSearchFieldProps) {
  return (
    <SearchField
      {...props}
      label="ค้นหาหุ้น"
      placeholder="ค้นหาหุ้นหรือ ETF"
      maxLength={MAX_QUERY_LENGTH}
      enterKeyHint="search"
      // Results are already there: "search" on a phone keyboard only puts the keyboard away.
      onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
    />
  );
}
