import { cva } from 'class-variance-authority';
import { MinusIcon, TriangleIcon } from 'lucide-react';
import { formatSignedCurrency, formatSignedPercent } from '@/lib/format';
import { cn } from '@/lib/utils';

// Hi-fi "Docs · Price change": always arrow + sign + colour, digits in tabular figures.
const priceChangeVariants = cva(
  'inline-flex items-baseline gap-1 font-bold tabular-nums whitespace-nowrap',
  {
    variants: {
      direction: { up: 'text-up', down: 'text-dn', flat: 'text-gray-600' },
      size: { sm: 'text-cap', md: 'text-small', lg: 'text-body' },
    },
    defaultVariants: { size: 'md' },
  },
);

// Solid triangle up / down, dash when flat. Icons scale with the text size.
const ARROWS = {
  up: <TriangleIcon className="fill-current" />,
  down: <TriangleIcon className="rotate-180 fill-current" />,
  flat: <MinusIcon />,
};
const SPOKEN = { up: 'ขึ้น', down: 'ลง', flat: 'ไม่เปลี่ยน' };

type PriceChangeProps = {
  /** The change: a percent for format="percent", dollars otherwise. Its sign sets the direction. */
  value: number;
  /** Percent shown in brackets with format="both". */
  percent?: number;
  format?: 'percent' | 'currency' | 'both';
  /** 12 / 14 / 16px. */
  size?: 'sm' | 'md' | 'lg';
  /** Plain text after the number, e.g. "วันนี้". */
  suffix?: string;
  /** Market closed: gray, with a "ปิดแล้ว" label. */
  closed?: boolean;
  className?: string;
};

function PriceChange({
  value,
  percent,
  format = 'percent',
  size,
  suffix,
  closed,
  className,
}: PriceChangeProps) {
  const direction = value > 0 ? 'up' : value < 0 ? 'down' : 'flat';
  const amount = format === 'percent' ? formatSignedPercent(value) : formatSignedCurrency(value);
  const shown =
    format === 'both' && percent !== undefined
      ? `${amount} (${formatSignedPercent(percent)})`
      : amount;
  const plain = (number: number) => Math.abs(number).toFixed(2);
  const spoken =
    format === 'percent'
      ? `${SPOKEN[direction]} ${plain(value)} เปอร์เซ็นต์`
      : `${SPOKEN[direction]} ${plain(value)} ดอลลาร์${percent !== undefined && format === 'both' ? ` (${plain(percent)} เปอร์เซ็นต์)` : ''}`;
  return (
    <span
      className={cn(
        priceChangeVariants({ direction: closed ? 'flat' : direction, size }),
        className,
      )}
    >
      {/* Screen readers get words ("ขึ้น 2.14 เปอร์เซ็นต์") instead of the arrow icon and symbols. */}
      <span
        aria-hidden
        className="inline-flex items-center gap-1 [&_svg]:size-[0.75em] [&_svg]:shrink-0"
      >
        {ARROWS[direction]}
        {shown}
      </span>
      <span className="sr-only">{spoken}</span>
      {suffix && <span>{suffix}</span>}
      {closed && <span className="text-cap font-normal text-gray-600">ปิดแล้ว</span>}
    </span>
  );
}

export { PriceChange, type PriceChangeProps };
