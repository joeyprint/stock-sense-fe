import { CirclePauseIcon, Trash2Icon } from 'lucide-react';
import Link from 'next/link';
import { Chip, Signal } from '@/components/ui/Chip';
import { PriceChange } from '@/components/ui/PriceChange';
import { Sparkline } from '@/components/ui/Sparkline';
import { formatPrice } from '@/lib/format';
import { SIGNAL_LABELS, type SignalLabel } from '@/lib/signals';
import { cn } from '@/lib/utils';

type WatchRowProps = {
  ticker: string;
  name: string;
  /** null when the backend has no quote yet: shows "—". */
  price: number | null;
  /** Percent change today. */
  change: number | null;
  /** Prices for the mini chart, oldest first. */
  spark?: readonly number[];
  /** Places the mini chart fills over the day (see Sparkline). */
  sparkSlots?: number;
  /** null: the column is there but the stock has no signal yet (under 60 days); left out: no column. */
  signal?: SignalLabel | null;
  /** From the backend: inactive stocks stopped trading. */
  status?: 'active' | 'inactive';
  /** Active rows link here (Stock Details). */
  href?: string;
  /** Inactive rows open details (e.g. a sheet) instead of linking. */
  onOpen?: () => void;
  /** Trash button, shown on inactive rows. */
  onRemove?: () => void;
  className?: string;
};

/**
 * Watchlist row: one link for the whole row, extra buttons sit above it. A box of 512px or more
 * (tablet, desktop) spreads it into columns that line up with <WatchColumns>.
 */
export function WatchRow(props: WatchRowProps) {
  const {
    ticker,
    name,
    price,
    change,
    spark = [],
    sparkSlots,
    signal,
    status = 'active',
    href,
    onOpen,
    onRemove,
  } = props;
  const inactive = status === 'inactive';
  const priceText = price === null ? '—' : formatPrice(price);
  const spoken = inactive
    ? `${name} หยุดซื้อขาย`
    : [
        name,
        price === null ? 'ไม่มีราคา' : `${price.toFixed(2)} ดอลลาร์`,
        change !== null &&
          `${change > 0 ? 'ขึ้น' : change < 0 ? 'ลง' : 'ไม่เปลี่ยน'} ${Math.abs(change).toFixed(2)}%`,
        signal && `สัญญาณ ${SIGNAL_LABELS[signal].text}`,
      ]
        .filter(Boolean)
        .join(' ');
  // after:absolute inset-0 stretches the link (or button) over the whole row.
  const cover =
    'outline-none after:absolute after:inset-0 after:content-[""] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary-700';

  return (
    <div
      className={cn(
        '@container relative flex min-h-16 items-center gap-3 border-b border-primary-100 px-4 py-3 last:border-b-0 active:bg-primary-50',
        inactive ? 'bg-gray-50' : 'hover:bg-primary-50',
        props.className,
      )}
    >
      <div className="min-w-0 flex-1">
        {inactive || !href ? (
          <button
            type="button"
            onClick={onOpen}
            aria-label={spoken}
            className={cn('cursor-pointer text-left', cover)}
          >
            <StockNames ticker={ticker} name={name} muted={inactive} />
          </button>
        ) : (
          <Link href={href} aria-label={spoken} className={cover}>
            <StockNames ticker={ticker} name={name} />
          </Link>
        )}
      </div>
      {inactive ? (
        <>
          <Chip color="gray" icon={<CirclePauseIcon />}>
            หยุดซื้อขาย
          </Chip>
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              aria-label={`ลบ ${ticker} ออกจาก Watchlist`}
              className="tap-target z-10 -mr-2 grid size-10 cursor-pointer place-items-center rounded-md text-gray-600 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-primary-700"
            >
              <Trash2Icon className="size-4.5" aria-hidden />
            </button>
          )}
        </>
      ) : (
        <>
          {/* Under 304px inside the padding (phones below 375px) the chart goes, so the ticker has room. */}
          <div className="shrink-0 @max-[19rem]:hidden @lg:flex-1">
            {/* Wider in a table, with the line kept at 2px. */}
            <Sparkline
              points={spark}
              slots={sparkSlots}
              className="@lg:h-8.25 @lg:w-24 @lg:*:stroke-[1.35]"
            />
          </div>
          {/* Fixed widths, so chart, price and signal line up from row to row. */}
          <div className="w-18 shrink-0 text-right @lg:flex @lg:w-1/2 @lg:items-center">
            <p className="text-small font-bold tabular-nums @lg:flex-1">{priceText}</p>
            <div className="flex justify-end @lg:flex-1">
              {change !== null && (
                <PriceChange value={change} size="sm" className="@lg:text-small" />
              )}
            </div>
          </div>
          {signal !== undefined && (
            <div className="flex w-19 shrink-0 justify-end">
              {signal ? (
                <Signal kind={SIGNAL_LABELS[signal].kind}>{SIGNAL_LABELS[signal].text}</Signal>
              ) : (
                <span className="text-small text-muted-foreground">—</span>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** Ticker over company name. */
export function StockNames({
  ticker,
  name,
  muted,
}: {
  ticker: string;
  name: string;
  muted?: boolean;
}) {
  return (
    <span className={cn('block', muted && 'text-gray-700')}>
      <span className="block text-small font-bold">{ticker}</span>
      <span className="block truncate text-cap text-muted-foreground">{name}</span>
    </span>
  );
}
