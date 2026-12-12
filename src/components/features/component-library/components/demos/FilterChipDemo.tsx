'use client';

import { useState } from 'react';
import { FilterChip } from '@/components/ui/Chip';

/** Indicator toggles: FilterChip is a button, so the page needs a client parent for onClick. */
export function FilterChipDemo({ initial = ['RSI'] }: { initial?: string[] }) {
  const [picked, setPicked] = useState(initial);
  const toggle = (name: string) =>
    setPicked((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  return (
    <div className="flex flex-wrap gap-2">
      {['EMA 50', 'RSI', 'MACD'].map((name) => (
        <FilterChip key={name} selected={picked.includes(name)} onClick={() => toggle(name)}>
          {name}
        </FilterChip>
      ))}
    </div>
  );
}
