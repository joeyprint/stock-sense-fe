import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// Hi-fi "Docs · Skeleton": gray-200 ↔ gray-100 shimmer; plain gray-200 when the user reduces motion.
const skeletonVariants = cva(
  'block animate-shimmer bg-linear-to-r from-gray-200 via-gray-100 to-gray-200 bg-size-[200%_100%] motion-reduce:animate-none motion-reduce:bg-gray-200 motion-reduce:bg-none',
  {
    variants: {
      variant: {
        text: 'h-3 rounded-md',
        circle: 'size-9 shrink-0 rounded-full',
        rect: 'h-24 rounded-md',
      },
    },
    defaultVariants: { variant: 'text' },
  },
);

type SkeletonProps = VariantProps<typeof skeletonVariants> & {
  /** Number or any CSS length. Circles use width for both sides. */
  width?: number | string;
  height?: number | string;
  /** Text only: stacked lines, the last one shorter like a real paragraph. */
  lines?: number;
  className?: string;
};

/**
 * Placeholder in the shape of the content that is loading. Hidden from screen readers:
 * put aria-busy="true" and one "กำลังโหลด" label on the box that is loading instead.
 */
function Skeleton({ variant, width, height, lines = 1, className }: SkeletonProps) {
  const size = { width, height: variant === 'circle' ? width : height };
  if (variant !== 'circle' && variant !== 'rect' && lines > 1) {
    return (
      <span aria-hidden className={cn('flex flex-col gap-2', className)} style={{ width }}>
        {Array.from({ length: lines }, (_, index) => (
          <span
            key={index}
            className={cn(skeletonVariants({ variant: 'text' }), index === lines - 1 && 'w-3/5')}
            style={{ height }}
          />
        ))}
      </span>
    );
  }
  return <span aria-hidden className={cn(skeletonVariants({ variant }), className)} style={size} />;
}

export { Skeleton, type SkeletonProps };
