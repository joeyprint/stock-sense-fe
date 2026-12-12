import type { ReactNode } from 'react';
import { PriceChange } from '@/components/ui/PriceChange';
import { Pill } from './Doc';

type DomainColor = { label: string; classes: string; sample: ReactNode };

// Domain colours use the palette directly (decided 11 Dec 2026). Class strings stay literal for Tailwind.
const DOMAIN_COLORS: DomainColor[] = [
  {
    label: 'ราคาขึ้น (คู่กับ ▲ เสมอ)',
    classes: 'text-success-700',
    sample: <PriceChange value={1.82} />,
  },
  {
    label: 'ราคาลง (คู่กับ ▼ เสมอ)',
    classes: 'text-error-700',
    sample: <PriceChange value={-0.69} />,
  },
  {
    label: 'แท่งเทียน / sparkline',
    classes: 'success-600 · error-600',
    sample: (
      <span className="flex gap-1">
        <i className="h-6 w-2 rounded-sm bg-success-600" />
        <i className="h-4 w-2 rounded-sm bg-error-600" />
      </span>
    ),
  },
  {
    label: 'ป้ายเข้าเพิ่ม',
    classes: 'bg-success-50 text-success-700',
    sample: <Pill className="bg-success-50 text-success-700">เข้าเพิ่ม</Pill>,
  },
  {
    label: 'ป้ายถือ',
    classes: 'bg-warning-50 text-warning-800',
    sample: <Pill className="bg-warning-50 text-warning-800">ถือ</Pill>,
  },
  {
    label: 'ป้ายควรขาย',
    classes: 'bg-error-50 text-error-700',
    sample: <Pill className="bg-error-50 text-error-700">ระวัง</Pill>,
  },
  {
    label: 'ป้าย AI',
    classes: 'bg-secondary-50 text-secondary-700',
    sample: <Pill className="bg-secondary-50 text-secondary-700">AI</Pill>,
  },
  {
    label: 'ป้าย ETF ใหม่ / ข่าว',
    classes: 'bg-info-50 text-info-700',
    sample: <Pill className="bg-info-50 text-info-700">ETF ใหม่</Pill>,
  },
];

export function DomainColors() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {DOMAIN_COLORS.map(({ label, classes, sample }) => (
        <li
          key={label}
          className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-4 py-3 shadow-card"
        >
          <div className="min-w-0">
            <p className="text-small font-bold">{label}</p>
            <code className="text-cap text-muted-foreground">{classes}</code>
          </div>
          {sample}
        </li>
      ))}
    </ul>
  );
}
