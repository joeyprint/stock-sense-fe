import { cn } from '@/lib/utils';
import type { LegendEntry } from '../indicatorLayers';

/** Lines over the price with their value at the bar shown (J8): colour swatch, name, value. */
export function IndicatorLegend({ entries }: { entries: readonly LegendEntry[] }) {
  if (!entries.length) return null;
  return (
    <dl className="flex flex-wrap gap-x-4 gap-y-1 px-1 text-cap">
      {entries.map(({ id, label, color, dashed, value }) => (
        <div key={id} className="flex items-center gap-1.5">
          <dt className="flex items-center gap-1.5 text-muted-foreground">
            {/* The line's colour and dash, as on the chart. */}
            <span
              aria-hidden
              className={cn('w-4 border-t-3', dashed && 'border-dashed')}
              style={{ borderColor: `var(--color-${color})` }}
            />
            {label}
          </dt>
          <dd className="font-bold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
