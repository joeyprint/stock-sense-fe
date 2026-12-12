import { cva, type VariantProps } from 'class-variance-authority';
import {
  ActivityIcon,
  CheckIcon,
  SparklesIcon,
  StarIcon,
  TrendingDownIcon,
  TrendingUpIcon,
} from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const CHIP_COLORS = [
  'primary',
  'secondary',
  'success',
  'warning',
  'error',
  'info',
  'gray',
] as const;
type ChipColor = (typeof CHIP_COLORS)[number];

// Hi-fi "Docs · Chip & Signal". Class strings stay literal so Tailwind can see them.
// filled: bg 500 · text 900
const FILLED: Record<ChipColor, string> = {
  primary: 'border-primary-500 bg-primary-500 text-primary-900',
  secondary: 'border-secondary-500 bg-secondary-500 text-secondary-900',
  success: 'border-success-500 bg-success-500 text-success-900',
  warning: 'border-warning-500 bg-warning-500 text-warning-900',
  error: 'border-error-500 bg-error-500 text-error-900',
  info: 'border-info-500 bg-info-500 text-info-900',
  gray: 'border-gray-500 bg-gray-500 text-gray-900',
};
// soft: bg 50 · text 800 (gray uses 100 so it shows on white)
const SOFT: Record<ChipColor, string> = {
  primary: 'border-primary-50 bg-primary-50 text-primary-800',
  secondary: 'border-secondary-50 bg-secondary-50 text-secondary-800',
  success: 'border-success-50 bg-success-50 text-success-800',
  warning: 'border-warning-50 bg-warning-50 text-warning-800',
  error: 'border-error-50 bg-error-50 text-error-800',
  info: 'border-info-50 bg-info-50 text-info-800',
  gray: 'border-gray-100 bg-gray-100 text-gray-800',
};
// outlined: border 600 · text 700
const OUTLINED: Record<ChipColor, string> = {
  primary: 'border-primary-600 bg-white text-primary-700',
  secondary: 'border-secondary-600 bg-white text-secondary-700',
  success: 'border-success-600 bg-white text-success-700',
  warning: 'border-warning-600 bg-white text-warning-700',
  error: 'border-error-600 bg-white text-error-700',
  info: 'border-info-600 bg-white text-info-700',
  gray: 'border-gray-600 bg-white text-gray-700',
};

const chipVariants = cva(
  'inline-flex h-6 shrink-0 items-center gap-1 rounded-full border px-2 text-cap font-bold whitespace-nowrap [&_svg]:size-3.25 [&_svg]:shrink-0 [&_svg]:stroke-[2.4]',
  {
    variants: {
      color: Object.fromEntries(CHIP_COLORS.map((color) => [color, ''])) as Record<
        ChipColor,
        string
      >,
      variant: { filled: '', soft: '', outlined: '' },
    },
    compoundVariants: CHIP_COLORS.flatMap((color) => [
      { color, variant: 'filled' as const, className: FILLED[color] },
      { color, variant: 'soft' as const, className: SOFT[color] },
      { color, variant: 'outlined' as const, className: OUTLINED[color] },
    ]),
    defaultVariants: { color: 'primary', variant: 'soft' },
  },
);

type ChipProps = VariantProps<typeof chipVariants> & {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
};

/** Short label for a status or category, e.g. "ETF ใหม่", "หยุดซื้อขาย". */
function Chip({ color, variant, icon, children, className }: ChipProps) {
  return (
    <span className={cn(chipVariants({ color, variant }), className)}>
      {icon}
      {children}
    </span>
  );
}

type FilterChipProps = Omit<ComponentProps<'button'>, 'color'> & { selected: boolean };

/** Toggle chip, e.g. an indicator on the chart. Selected: primary-500 with a check mark. */
function FilterChip({ selected, children, className, ...props }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        chipVariants(),
        'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700',
        selected
          ? 'border-primary-500 bg-primary-500 text-primary-900'
          : 'border-primary-100 bg-primary-100 text-primary-800 hover:bg-primary-200',
        className,
      )}
      {...props}
    >
      {selected && <CheckIcon aria-hidden />}
      {children}
    </button>
  );
}

// Every signal has its own icon, so it reads without colour (Hi-fi rule).
const SIGNALS = {
  up: { icon: TrendingUpIcon, className: 'border-up-bg bg-up-bg text-up' },
  hold: { icon: ActivityIcon, className: 'border-warning-50 bg-warning-50 text-warning-800' },
  dn: { icon: TrendingDownIcon, className: 'border-dn-bg bg-dn-bg text-dn' },
  ai: { icon: SparklesIcon, className: 'border-secondary-50 bg-secondary-50 text-secondary-700' },
  info: { icon: StarIcon, className: 'border-info-50 bg-info-50 text-info-700' },
};

/** Buy / hold / sell or AI signal: icon + colour + text, e.g. <Signal kind="up">เข้าเพิ่ม</Signal>. */
function Signal({
  kind,
  children,
  className,
}: {
  kind: keyof typeof SIGNALS;
  children: ReactNode;
  className?: string;
}) {
  const { icon: Icon, className: colors } = SIGNALS[kind];
  return (
    <span className={cn(chipVariants(), colors, className)}>
      <Icon aria-hidden />
      {children}
    </span>
  );
}

export { Chip, CHIP_COLORS, FilterChip, Signal, type ChipProps };
