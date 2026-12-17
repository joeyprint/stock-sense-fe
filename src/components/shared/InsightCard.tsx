import { ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';
import { Signal } from '@/components/ui/Chip';
import { Card } from '@/components/ui/Card';
import { PriceChange } from '@/components/ui/PriceChange';
import { formatPrice } from '@/lib/format';
import { SIGNAL_LABELS, type SignalLabel } from '@/lib/signals';
import { cn } from '@/lib/utils';

type InsightCardProps = {
  ticker: string;
  signal: SignalLabel;
  /** The AI's reason, always there (Hi-fi rule). Cut at 3 lines. */
  summary: string;
  /** The full reason: the stock's page. The whole card is this one link. */
  href: string;
  /** Percent change that day. Given: a footer with it and "ดูเหตุผล" (Hi-fi Desktop). */
  change?: number;
  /** Last price, shown before the change in the footer. */
  price?: number;
  /** Placed inside another card: gray fill, no border or shadow (Hi-fi Desktop). */
  inCard?: boolean;
  className?: string;
};

/** Hi-fi Overview "AI Insights": one stock's AI summary with its signal, linking to the full reason. */
export function InsightCard({
  ticker,
  signal,
  summary,
  href,
  change,
  price,
  inCard,
  className,
}: InsightCardProps) {
  const label = SIGNAL_LABELS[signal];
  return (
    <Card
      asChild
      interactive
      className={cn(
        // relative: holds the sr-only label, which would otherwise widen a scrolling row of cards.
        'relative flex flex-col gap-2',
        inCard && 'rounded-lg border-0 bg-gray-50 shadow-none',
        className,
      )}
    >
      <Link href={href}>
        {/* The section heading says "AI Insights" on screen; the card says it to screen readers. */}
        <span className="sr-only">สรุปโดย AI:</span>
        <span className="flex items-center justify-between gap-2">
          <span className="text-body font-bold">{ticker}</span>
          <Signal kind={label.kind}>{label.text}</Signal>
        </span>
        <span className="line-clamp-3 text-small text-primary-800">{summary}</span>
        {change !== undefined && (
          <span className="mt-auto flex items-center gap-2 border-t border-border pt-3 text-small">
            {price !== undefined && (
              <span className="font-bold tabular-nums">{formatPrice(price)}</span>
            )}
            <PriceChange value={change} />
            <span className="ml-auto flex items-center gap-1 font-bold text-primary-700">
              ดูเหตุผล
              <ChevronRightIcon className="size-4" aria-hidden />
            </span>
          </span>
        )}
      </Link>
    </Card>
  );
}
