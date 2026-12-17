import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

export type Fact = { label: string; value: ReactNode };

/** Card with a heading (and an icon before it, if given) and label–value rows. */
export function FactsCard({
  title,
  icon,
  facts,
}: {
  title: string;
  icon?: ReactNode;
  facts: Fact[];
}) {
  return (
    <Card asChild>
      <section aria-label={title}>
        <h2 className="flex items-center gap-2 text-body font-bold">
          {icon && <span className="text-primary-700 [&>svg]:size-4.5">{icon}</span>}
          {title}
        </h2>
        <dl className="mt-1">
          {facts.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-4 border-b border-primary-100 py-2.5 text-small last:border-b-0 last:pb-0"
            >
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="min-w-0 text-right font-bold wrap-anywhere tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Card>
  );
}

/** Leave out `title` when it depends on the answer. */
export function FactsSkeleton({ title }: { title?: string }) {
  return (
    <Card aria-hidden className="flex flex-col gap-6">
      {title ? (
        <h2 className="-my-1 text-body font-bold">{title}</h2>
      ) : (
        <Skeleton width={144} height={16} />
      )}
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="flex justify-between">
          <Skeleton width={96} />
          <Skeleton width={64} />
        </div>
      ))}
    </Card>
  );
}
