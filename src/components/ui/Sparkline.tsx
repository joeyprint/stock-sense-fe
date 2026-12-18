import { cn } from '@/lib/utils';

type SparklineProps = {
  /** Closing prices, oldest first. Fewer than 2 points draws nothing. */
  points: readonly number[];
  /** Places along the width, when the line fills them over time (e.g. today so far): it starts at the left and stops short. Default: one per point. */
  slots?: number;
  width?: number;
  height?: number;
  className?: string;
};

/** Tiny trend line (Hi-fi List row: 64×22, 2px). Green when the last point is at or above the first. */
function Sparkline({ points, slots, width = 64, height = 22, className }: SparklineProps) {
  if (points.length < 2) return null;
  const low = Math.min(...points);
  const range = Math.max(...points) - low || 1;
  const pad = 2; // keeps the 2px stroke inside the box
  const path = points
    .map((point, index) => {
      const x = (index / (Math.max(slots ?? 0, points.length) - 1)) * width;
      const y = pad + (1 - (point - low) / range) * (height - pad * 2);
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
  const rising = points[points.length - 1] >= points[0];
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden
      className={cn(
        'shrink-0 overflow-visible',
        rising ? 'text-chart-up' : 'text-chart-dn',
        className,
      )}
    >
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export { Sparkline, type SparklineProps };
