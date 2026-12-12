'use client';

import { PriceChart } from '@/components/ui/PriceChart';
import { isOutsideRegularHours } from '@/lib/marketHours';
import { sampleBars } from './sampleBars';

const BARS = sampleBars('1D');

/** One trading day with pre-market and after-hours shaded. A client file because it passes a function. */
export function ExtendedHoursDemo({ className }: { className?: string }) {
  return (
    <PriceChart
      bars={BARS}
      isShaded={isOutsideRegularHours}
      summary="ตัวอย่าง 1 วัน"
      className={className}
    />
  );
}
