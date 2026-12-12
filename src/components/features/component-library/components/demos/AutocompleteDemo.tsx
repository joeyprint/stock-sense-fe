'use client';

import { useState } from 'react';
import { Autocomplete } from '@/components/ui/Autocomplete';
import { SAMPLE_INDICATORS } from './sampleOptions';

/** Live Autocomplete with local filtering; real searches filter in a query hook instead. */
export function AutocompleteDemo() {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string>();
  const typed = query.trim().toLowerCase();
  const results = SAMPLE_INDICATORS.filter((option) =>
    option.label.toLowerCase().startsWith(typed),
  );
  return (
    <div className="w-full max-w-80">
      <Autocomplete
        label="ค้นหา Indicator"
        placeholder="ค้นหา Indicator"
        value={query}
        onValueChange={setQuery}
        results={typed ? results : []}
        status="success"
        recent={['RSI', 'MACD', 'EMA']}
        emptyHint="ลองชื่อย่อ เช่น RSI หรือ EMA"
        onSelect={(option) => setPicked(option.label)}
      />
      <p className="mt-2 text-cap text-muted-foreground" aria-live="polite">
        {picked ? `เลือก ${picked}` : 'ลองพิมพ์ r หรือกดช่องว่างเพื่อดูคำค้นล่าสุด'}
      </p>
    </div>
  );
}
