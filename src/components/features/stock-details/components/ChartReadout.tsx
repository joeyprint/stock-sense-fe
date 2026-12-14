import type { ChartBar } from '@/components/ui/PriceChart';
import { formatPrice, formatThaiDate, formatThaiDateTime, formatVolume } from '@/lib/format';

/** When the bar was: a date for daily bars, a date and Thai time for shorter ones. */
export function barTime(bar: ChartBar, isDaily: boolean) {
  const isoTime = new Date(bar.time * 1000).toISOString();
  return isDaily ? formatThaiDate(isoTime) : formatThaiDateTime(isoTime);
}

/** Numbers of one bar, above the chart. Labels over the numbers on phones, beside them from tablets up. */
export function ChartReadout({ bar }: { bar: ChartBar }) {
  const values = [
    { label: 'เปิด', value: formatPrice(bar.open) },
    { label: 'สูง', value: formatPrice(bar.high) },
    { label: 'ต่ำ', value: formatPrice(bar.low) },
    { label: 'ปิด', value: formatPrice(bar.close) },
    { label: 'Volume', value: bar.volume == null ? '—' : formatVolume(bar.volume) },
  ];
  return (
    <dl className="flex justify-between px-1 text-cap md:justify-start md:gap-x-5">
      {values.map(({ label, value }) => (
        <div key={label} className="md:flex md:gap-1.5">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="font-bold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
