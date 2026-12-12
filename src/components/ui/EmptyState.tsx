import { BellIcon, ChartPieIcon, ClockIcon, SearchIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Lottie } from './Lottie';

const ANIMATIONS = {
  watchlist: { src: '/lottie/empty-watchlist.json', size: 'h-40 w-50' },
  // A worried face: only for "not found" and "could not load".
  search: { src: '/lottie/search-empty.json', size: 'h-34 w-50' },
};

// shortcut: lucide icon in a circle; move to ANIMATIONS when the Hi-fi has a Lottie file for them.
const ICONS = {
  // Nothing typed yet, so nothing went wrong.
  'search-start': SearchIcon,
  portfolio: ChartPieIcon,
  notif: BellIcon,
  // Page that exists in the menu but has no content yet.
  soon: ClockIcon,
};

type EmptyStateProps = {
  illustration: keyof typeof ANIMATIONS | keyof typeof ICONS;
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

/** The title says it all, so the picture is decoration. */
function Illustration({ name }: { name: EmptyStateProps['illustration'] }) {
  if (name in ANIMATIONS) {
    const { src, size } = ANIMATIONS[name as keyof typeof ANIMATIONS];
    return <Lottie src={src} className={size} />;
  }
  const Icon = ICONS[name as keyof typeof ICONS];
  return (
    <span
      aria-hidden
      className="flex size-18 items-center justify-center rounded-full bg-primary-100 text-primary-700"
    >
      <Icon className="size-8" strokeWidth={1.75} />
    </span>
  );
}

/** Screen with no data yet: why it is empty and one button to move on. */
function EmptyState({
  illustration,
  title,
  description,
  action,
  headingLevel = 2,
  className,
}: EmptyStateProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className={cn('flex flex-col items-center px-4 py-6 text-center', className)}>
      <Illustration name={illustration} />
      <Heading className="mt-4 text-sub text-foreground">{title}</Heading>
      {description && <p className="mt-1 max-w-72 text-small text-primary-700">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export { EmptyState, type EmptyStateProps };
