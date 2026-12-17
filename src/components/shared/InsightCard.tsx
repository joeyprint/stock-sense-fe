import { ChevronRightIcon, SparklesIcon } from 'lucide-react';
import Link from 'next/link';
import { Signal } from '@/components/ui/Chip';
import { Card } from '@/components/ui/Card';
import { PriceChange } from '@/components/ui/PriceChange';
import { SIGNAL_LABELS, type SignalLabel } from '@/lib/signals';
import { cn } from '@/lib/utils';

type InsightCardProps = {
  ticker: string;
  signal: SignalLabel;
  /** The AI's reason, always there (Hi-fi rule). Cut at 2 lines. */
  summary: string;
  /** The full reason: the stock's page. The whole card is this one link. */
  href: string;
  /** Percent change that day. Given: a footer with it and "ดูเหตุผล"; left out: the "สรุปโดย AI" label. */
  change?: number;
  className?: string;
};

/** Hi-fi "Docs · Insight card": one stock's AI summary with its signal, linking to the full reason. */
export function InsightCard({
  ticker,
  signal,
  summary,
  href,
  change,
  className,
}: InsightCardProps) {
  const label = SIGNAL_LABELS[signal];
  return (
    <Card asChild interactive className={cn('flex flex-col gap-2 rounded-lg p-4', className)}>
      <Link href={href}>
        <span className="flex items-center justify-between gap-2">
          <span className="text-small font-bold">{ticker}</span>
          <Signal kind={label.kind}>{label.text}</Signal>
        </span>
        <span className="line-clamp-2 text-small text-gray-700">{summary}</span>
        {change === undefined ? (
          <span className="flex items-center gap-1 text-cap font-bold text-secondary-700">
            <SparklesIcon className="size-3.5" aria-hidden />
            สรุปโดย AI
          </span>
        ) : (
          <span className="mt-auto flex items-center gap-3 border-t border-primary-100 pt-3">
            <span className="sr-only">สรุปโดย AI</span>
            <PriceChange value={change} />
            <span className="ml-auto flex items-center text-small font-bold text-primary-700">
              ดูเหตุผล
              <ChevronRightIcon className="size-4" aria-hidden />
            </span>
          </span>
        )}
      </Link>
    </Card>
  );
}
