'use client';

import { useState } from 'react';
import { SearchField } from '@/components/ui/SearchField';

/** Search box on its own: type to see the clear button. */
export function SearchFieldDemo() {
  const [query, setQuery] = useState('');
  return (
    <SearchField
      label="ค้นหาหุ้น"
      placeholder="ค้นหาหุ้นหรือ ETF"
      value={query}
      onValueChange={setQuery}
      className="w-full"
    />
  );
}
