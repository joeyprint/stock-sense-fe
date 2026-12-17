'use client';

import { SparklesIcon } from 'lucide-react';
import { InsightCard } from '@/components/shared/InsightCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { useInsights } from '@/hooks/queries/useInsights';
import { formatThaiDateTime } from '@/lib/format';

/** Cards side by side on tablets and desktop (Hi-fi Desktop); phones scroll through them all. */
const WIDE_COUNT = 3;

/**
 * "AI Insights" on Overview (Hi-fi J1 phone, Desktop). Shows nothing when there are none or they
 * fail to load: the Watchlist below must work without them.
 */
export function OverviewInsights() {
  const { data, isPending } = useInsights();
  const items = data?.items ?? [];
  if (!isPending && items.length === 0) return null;
  // The newest note; with the date, so one from an earlier day shows as such.
  const updatedAt = items.reduce(
    (latest, { createdAt }) => (createdAt > latest ? createdAt : latest),
    '',
  );

  return (
    <section
      aria-labelledby="ai-insights"
      aria-busy={isPending}
      className="mb-6 md:rounded-xl md:border md:border-border md:bg-card md:p-6 md:shadow-card"
    >
      <header className="mb-3 flex min-h-8 items-center justify-between gap-4">
        <h2 id="ai-insights" className="flex items-center gap-2 text-sub">
          <SparklesIcon className="size-4.5 text-secondary-500" aria-hidden />
          AI Insights
        </h2>
        {updatedAt && (
          <span className="text-cap text-primary-700">อัปเดต {formatThaiDateTime(updatedAt)}</span>
        )}
      </header>
      {isPending ? (
        <div className="flex gap-3 md:grid md:grid-cols-3">
          <span className="sr-only">กำลังโหลด AI Insights</span>
          {Array.from({ length: WIDE_COUNT }, (_, index) => (
            <Skeleton
              key={index}
              variant="rect"
              className="h-28 w-59 shrink-0 rounded-xl md:w-auto md:rounded-lg"
            />
          ))}
        </div>
      ) : (
        <>
          <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 md:hidden">
            {items.map(({ symbol, signal, summary }) => (
              <li key={symbol} className="flex w-59 shrink-0">
                <InsightCard
                  ticker={symbol}
                  signal={signal.label}
                  summary={summary}
                  href={`/stocks/${symbol}`}
                  className="w-full"
                />
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-3 gap-3 max-md:hidden">
            {items.slice(0, WIDE_COUNT).map(({ symbol, signal, summary, changePercent }) => (
              <li key={symbol} className="flex">
                <InsightCard
                  ticker={symbol}
                  signal={signal.label}
                  summary={summary}
                  href={`/stocks/${symbol}`}
                  change={changePercent}
                  inCard
                  className="w-full"
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
