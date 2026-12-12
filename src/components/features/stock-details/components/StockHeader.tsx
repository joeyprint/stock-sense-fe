import { WatchStar } from '@/components/shared/WatchStar';
import { Chip } from '@/components/ui/Chip';
import { PriceChange } from '@/components/ui/PriceChange';
import type { StockDetails } from '@/lib/api/stocks';
import { formatPrice, formatThaiDateTime } from '@/lib/format';
import type { Change } from '../rangeChange';

type StockHeaderProps = {
  stock: StockDetails;
  /** How far the price moved over the period on screen. Null when there is nothing to compare with. */
  change: Change | null;
  /** Period of the change, e.g. "1 เดือน". */
  period: string;
  onToggleStar: () => void;
};

/** Top of the stock page: name, latest price, change, how fresh it is, and the Watchlist star. */
export function StockHeader({ stock, change, period, onToggleStar }: StockHeaderProps) {
  const { symbol, name, exchange, price, market, source, inWatchlist } = stock;
  return (
    <section aria-label={`ราคา ${symbol}`} className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-cap text-muted-foreground">
          {exchange} · {name}
        </p>
        <p className="text-h1 tabular-nums">{price ? formatPrice(price.last) : '—'}</p>
        {/* Keeps its line while empty, so switching the period does not move the page. */}
        <p className="flex min-h-6 flex-wrap items-baseline gap-x-1">
          {change && (
            <>
              <PriceChange value={change.amount} percent={change.percent} format="both" />
              <span className="text-cap text-muted-foreground">· {period}</span>
            </>
          )}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-cap text-muted-foreground">
          {market && (
            <Chip color={market.isOpen ? 'success' : 'gray'}>
              {market.isOpen ? 'ตลาดเปิด' : 'ตลาดปิด'}
            </Chip>
          )}
          {source.delayed && <Chip color="warning">ล่าช้า 15 นาที</Chip>}
          <span>{price ? `ราคาเมื่อ ${formatThaiDateTime(price.time)}` : 'ยังไม่มีราคา'}</span>
        </div>
      </div>
      <WatchStar
        symbol={symbol}
        inWatchlist={inWatchlist}
        onToggle={onToggleStar}
        className={inWatchlist ? 'bg-secondary-50' : undefined}
      />
    </section>
  );
}
