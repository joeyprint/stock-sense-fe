import { CirclePauseIcon } from 'lucide-react';
import { Chip, Signal } from '@/components/ui/Chip';
import { FilterChipDemo } from '../components/demos/FilterChipDemo';
import { chipProps, chipSpec } from './chipSpec';
import type { ComponentDocData } from './types';

const COLORS = ['primary', 'secondary', 'success', 'warning', 'error', 'info'] as const;

function AllColors({ variant }: { variant: 'filled' | 'soft' | 'outlined' }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {COLORS.map((color) => (
        <Chip key={color} color={color} variant={variant} className="capitalize">
          {color}
        </Chip>
      ))}
    </div>
  );
}

export const signals = (
  <div className="flex flex-wrap justify-center gap-2">
    <Signal kind="up">เข้าเพิ่ม</Signal>
    <Signal kind="hold">ถือ</Signal>
    <Signal kind="dn">ควรขาย</Signal>
  </div>
);

const inactive = (
  <Chip color="gray" icon={<CirclePauseIcon />}>
    หยุดซื้อขาย
  </Chip>
);

/** Every chip the app uses. */
export const appChips = (
  <div className="flex flex-wrap gap-2">
    <Signal kind="up">เข้าเพิ่ม</Signal>
    <Signal kind="hold">ถือ</Signal>
    <Signal kind="dn">ควรขาย</Signal>
    <Signal kind="ai">AI</Signal>
    <Signal kind="info">ETF ใหม่</Signal>
    <Chip>EMA 50</Chip>
    {inactive}
  </div>
);

// Content of Hi-fi "Docs · Chip & Signal". Hi-fi has no States section.
export const chipDoc: ComponentDocData = {
  name: 'Chip & Signal',
  summary: 'ป้ายสั้นๆ สำหรับสถานะ หมวด และสัญญาณซื้อ ถือ ขาย สัญญาณทุกตัวมีไอคอนคู่กับสีเสมอ',
  hero: appChips,
  anatomy: {
    preview: <Signal kind="up">เข้าเพิ่ม</Signal>,
    parts: [
      { title: 'Container', detail: 'สูง 24 · มุมเต็ม · padding 8' },
      { title: 'Icon', detail: '13px เส้น 2.4' },
      { title: 'Label', detail: '12px ตัวหนา' },
    ],
  },
  variants: [
    { title: 'Filled', caption: 'เด่นมาก ใช้น้อย', preview: <AllColors variant="filled" /> },
    { title: 'Soft', caption: 'ใช้บ่อยสุด', preview: <AllColors variant="soft" /> },
    { title: 'Outlined', caption: 'บนพื้นสี', preview: <AllColors variant="outlined" /> },
    { title: 'สัญญาณ', caption: 'Signal kind="up" | "hold" | "dn"', preview: signals },
    {
      title: 'AI & ข้อมูล',
      caption: 'Signal kind="ai" | "info"',
      preview: (
        <div className="flex gap-2">
          <Signal kind="ai">AI</Signal>
          <Signal kind="info">ETF ใหม่</Signal>
        </div>
      ),
    },
    { title: 'Filter chip', caption: 'เลือกได้ · Indicator (ลองกด)', preview: <FilterChipDemo /> },
    { title: 'สถานะหุ้น', caption: 'Inactive · color="gray"', preview: inactive },
  ],
  spec: chipSpec,
  usage: [
    {
      good: true,
      text: 'ใส่ไอคอนในสัญญาณทุกครั้ง คนตาบอดสีก็แยกได้',
      preview: (
        <div className="flex gap-2">
          <Signal kind="up">เข้าเพิ่ม</Signal>
          <Signal kind="dn">ควรขาย</Signal>
        </div>
      ),
    },
    {
      good: false,
      text: 'ใช้แค่สีแยกสัญญาณ',
      preview: (
        <div className="flex gap-2">
          <Chip color="success" variant="filled">
            เข้าเพิ่ม
          </Chip>
          <Chip color="error" variant="filled">
            ควรขาย
          </Chip>
        </div>
      ),
    },
  ],
  a11y: [
    'สัญญาณมีข้อความและไอคอนเสมอ ไม่ใช่จุดสีอย่างเดียว (ไอคอนเป็น aria-hidden)',
    'Filter chip เป็นปุ่มที่ใช้ aria-pressed',
    'Contrast ของตัวหนังสือบน soft ผ่าน 7:1',
  ],
  props: chipProps,
  code: '<Signal kind="up">เข้าเพิ่ม</Signal>\n<Chip color="info" variant="soft">ETF ใหม่</Chip>\n<FilterChip selected={on} onClick={toggle}>RSI</FilterChip>',
  related: ['Insight card', 'Price change'],
  prev: 'Empty state',
  next: 'Price change',
};
