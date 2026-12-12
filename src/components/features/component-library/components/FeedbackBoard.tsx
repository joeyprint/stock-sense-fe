import { LoaderCircleIcon } from 'lucide-react';
import { Alert, ALERT_SEVERITIES } from '@/components/ui/Alert';
import { Chip, CHIP_COLORS } from '@/components/ui/Chip';
import { PriceChange } from '@/components/ui/PriceChange';
import { Skeleton } from '@/components/ui/Skeleton';
import { ToastDemo } from './demos/ToastDemo';
import { DocGroup } from './Doc';

const CHIP_VARIANTS = [
  { variant: 'filled', label: 'Filled' },
  { variant: 'soft', label: 'Soft (ใช้บ่อยสุด)' },
  { variant: 'outlined', label: 'Outlined' },
] as const;
const ALERT_VARIANTS = [
  { variant: 'soft', label: 'Soft' },
  { variant: 'filled', label: 'Filled' },
  { variant: 'outlined', label: 'Outlined' },
] as const;
const MESSAGES = {
  success: { title: 'บันทึกแล้ว', text: 'เพิ่ม VOO 0.555 หุ้นเข้าพอร์ต' },
  warning: { title: 'RSI ใกล้โซนร้อน', text: 'อาจแบ่งเข้า 2 ไม้' },
  error: { title: 'โหลดราคาไม่สำเร็จ', text: 'ลองใหม่อีกครั้ง' },
  info: { title: 'ข้อมูลล่าช้า 15 นาที', text: 'ราคา SIP จาก Alpaca' },
};

/** Hi-fi "Chip · 3 variant × 6 สี", plus the gray one for stopped stocks. */
export function ChipMatrix() {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[480px] text-left text-small">
        <thead>
          <tr className="border-b border-border">
            <th className="p-3">
              <span className="sr-only">สี</span>
            </th>
            {CHIP_VARIANTS.map(({ variant, label }) => (
              <th key={variant} className="p-3 font-bold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CHIP_COLORS.map((color) => (
            <tr key={color} className="border-b border-border last:border-0">
              <th scope="row" className="p-3 font-bold capitalize">
                {color}
              </th>
              {CHIP_VARIANTS.map(({ variant }) => (
                <td key={variant} className="p-3">
                  <Chip color={color} variant={variant} className="capitalize">
                    {color}
                  </Chip>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Hi-fi "Alert · Soft / Filled / Outlined". */
export function AlertMatrix() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {ALERT_VARIANTS.map(({ variant, label }) => (
        <DocGroup key={variant} title={label} className="flex-col items-stretch gap-3">
          {ALERT_SEVERITIES.map((severity) => (
            <Alert
              key={severity}
              variant={variant}
              severity={severity}
              title={MESSAGES[severity].title}
            >
              {MESSAGES[severity].text}
            </Alert>
          ))}
        </DocGroup>
      ))}
    </div>
  );
}

/** Hi-fi "Data display". The notification badge comes with notifications in Phase 2. */
export function DataDisplay() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <DocGroup
        title="Price change"
        note="มีลูกศรคู่กับสีเสมอ · success-700 / error-700 บนพื้นขาว"
        className="flex-col items-start"
      >
        <PriceChange value={1.82} />
        <PriceChange value={-2.14} />
        <PriceChange value={9.1} percent={6.83} format="both" size="lg" />
      </DocGroup>
      <DocGroup title="Toast" note="gray-800 · แสดง 4 วิ (มีปุ่ม 6 วิ) · มีปุ่มได้ 1 ปุ่ม">
        <ToastDemo />
      </DocGroup>
      <DocGroup title="Skeleton · Spinner" className="flex-col items-stretch gap-3">
        <Skeleton lines={3} />
        <p className="flex items-center gap-2 text-small text-muted-foreground">
          <LoaderCircleIcon
            className="size-4 animate-spin text-primary-500 motion-reduce:animate-none"
            aria-hidden
          />
          กำลังโหลด
        </p>
      </DocGroup>
    </div>
  );
}
