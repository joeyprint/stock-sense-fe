import {
  BellIcon,
  ChartPieIcon,
  ClockIcon,
  SearchIcon,
  StarIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// shortcut: lucide icon in a circle, as the Hi-fi board draws it; swap for Lottie JSON when the files exist.
const ILLUSTRATIONS: Record<'watchlist' | 'search' | 'portfolio' | 'notif' | 'soon', LucideIcon> = {
  watchlist: StarIcon,
  search: SearchIcon,
  portfolio: ChartPieIcon,
  notif: BellIcon,
  // Page that exists in the menu but has no content yet.
  soon: ClockIcon,
};

type EmptyStateProps = {
  illustration: keyof typeof ILLUSTRATIONS;
  /** Says what is empty, e.g. "ยังไม่มีหุ้นใน Watchlist". */
  title: string;
  /** One line on why it helps to fill it. */
  description?: string;
  /** One contained button that leads to the next step. */
  action?: ReactNode;
  /** Pick the level that fits the page outline. */
  headingLevel?: 2 | 3;
  className?: string;
};

/** Screen with no data yet: why it is empty and one button to move on. */
function EmptyState({
  illustration,
  title,
  description,
  action,
  headingLevel = 2,
  className,
}: EmptyStateProps) {
  const Icon = ILLUSTRATIONS[illustration];
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className={cn('flex flex-col items-center px-4 py-6 text-center', className)}>
      {/* The title says it all, so the picture is decoration. */}
      <span
        aria-hidden
        className="flex size-18 items-center justify-center rounded-full bg-primary-100 text-primary-700"
      >
        <Icon className="size-8" strokeWidth={1.75} />
      </span>
      <Heading className="mt-4 text-sub text-foreground">{title}</Heading>
      {description && <p className="mt-1 max-w-72 text-small text-primary-700">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export { EmptyState, type EmptyStateProps };
