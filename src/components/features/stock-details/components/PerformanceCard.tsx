import { PriceChange } from '@/components/ui/PriceChange';
import type { StockDetails } from '@/lib/api/stocks';
import { RANGE_LABELS } from '../chartRanges';
import { FactsCard } from './FactsCard';

export const PERFORMANCE_TITLE = 'ผลตอบแทนตามช่วงเวลา';

/** % change of every period at once, to compare without switching the chart. */
export function PerformanceCard({ changes }: { changes: StockDetails['changes'] }) {
  return (
    <FactsCard
      title={PERFORMANCE_TITLE}
      facts={changes.map(({ range, percent }) => ({
        label: RANGE_LABELS[range],
        value: percent === null ? '—' : <PriceChange value={percent} />,
      }))}
    />
  );
}
