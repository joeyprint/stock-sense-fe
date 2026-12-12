import { PriceChange } from '@/components/ui/PriceChange';
import type { ComponentDocData } from './types';

export const priceSamples = (
  <div className="flex flex-wrap items-baseline justify-center gap-6">
    <PriceChange value={2.14} size="lg" />
    <PriceChange value={-86.1} percent={-0.69} format="both" size="lg" />
    <PriceChange value={0} size="lg" />
  </div>
);

// Content of Hi-fi "Docs · Price change".
export const priceChangeDoc: ComponentDocData = {
  name: 'Price change',
  summary: 'แสดงราคาขึ้นลงเป็นจำนวนเงินหรือเปอร์เซ็นต์ ใช้สีเขียว/แดงคู่กับ ▲▼ ทุกครั้ง',
  hero: priceSamples,
  anatomy: {
    preview: <PriceChange value={12.4} percent={2.14} format="both" size="lg" />,
    parts: [
      { title: 'ทิศทาง', detail: '▲ ขึ้น · ▼ ลง · — ไม่เปลี่ยน' },
      { title: 'จำนวนเงิน', detail: 'มีเครื่องหมาย + / − และ $' },
      { title: 'เปอร์เซ็นต์', detail: 'ทศนิยม 2 ตำแหน่ง ในวงเล็บ' },
      { title: 'ตัวเลข', detail: 'tabular figures ให้หลักตรงกัน' },
    ],
  },
  variants: [
    {
      title: 'Hero',
      caption: 'การ์ดพอร์ต 16px · size="lg"',
      preview: <PriceChange value={-86.1} percent={-0.69} format="both" suffix="วันนี้" size="lg" />,
    },
    { title: 'ตาราง', caption: '14px · size="md"', preview: <PriceChange value={0.42} /> },
    {
      title: 'แถว',
      caption: '12px ใต้ราคา · size="sm"',
      preview: <PriceChange value={-1.25} size="sm" />,
    },
  ],
  states: [
    { title: 'ขึ้น', caption: 'text-up', preview: <PriceChange value={2.14} /> },
    { title: 'ลง', caption: 'text-dn', preview: <PriceChange value={-0.69} /> },
    { title: 'ไม่เปลี่ยน', caption: 'gray-600', preview: <PriceChange value={0} /> },
    { title: 'ตลาดปิด', caption: 'gray + ป้าย', preview: <PriceChange value={0.42} closed /> },
  ],
  spec: [
    { property: 'ขึ้น', value: 'success-700 ▲', classes: 'text-up' },
    { property: 'ลง', value: 'error-700 ▼', classes: 'text-dn' },
    { property: 'ไม่เปลี่ยน', value: 'gray-600 —', classes: 'text-gray-600' },
    { property: 'พื้นหลัง (ถ้ามี)', value: 'success-50 / error-50', classes: 'bg-up-bg · bg-dn-bg' },
    { property: 'ตัวเลข', value: 'tabular figures', classes: 'tabular-nums' },
    {
      property: 'รูปแบบ',
      value: '+$1,234.56 (+1.23%) · ลบใช้ − (U+2212)',
      classes: 'formatSignedCurrency · formatSignedPercent (lib/format)',
    },
  ],
  usage: [
    {
      good: true,
      text: 'ใช้ ▲▼ คู่กับสีทุกครั้ง',
      preview: (
        <div className="flex gap-3">
          <PriceChange value={2.14} />
          <PriceChange value={-0.69} />
        </div>
      ),
    },
    {
      good: false,
      text: 'ใช้สีอย่างเดียวโดยไม่มีลูกศรหรือเครื่องหมาย',
      preview: (
        <div className="flex gap-3 text-small font-bold">
          <span className="text-up">2.14%</span>
          <span className="text-dn">0.69%</span>
        </div>
      ),
    },
  ],
  a11y: [
    'screen reader อ่านเป็นคำ เช่น "ขึ้น 2.14 เปอร์เซ็นต์" (ข้อความ sr-only, ลูกศรและสัญลักษณ์เป็น aria-hidden)',
    'ไม่ใช้สีอย่างเดียว มีลูกศรและเครื่องหมายเสมอ',
    'สี up/dn บนพื้นขาวผ่าน 4.5:1',
  ],
  props: [
    {
      name: 'value',
      type: 'number',
      defaultValue: '–',
      description: 'ค่าที่เปลี่ยน (เปอร์เซ็นต์ หรือดอลลาร์)',
    },
    {
      name: 'percent',
      type: 'number',
      defaultValue: '–',
      description: 'เปอร์เซ็นต์ในวงเล็บ (format="both")',
    },
    {
      name: 'format',
      type: "'percent' | 'currency' | 'both'",
      defaultValue: "'percent'",
      description: '',
    },
    { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '12 / 14 / 16' },
    { name: 'suffix', type: 'string', defaultValue: '–', description: 'เช่น วันนี้' },
    {
      name: 'closed',
      type: 'boolean',
      defaultValue: 'false',
      description: 'ตลาดปิด: สีเทา + ป้าย "ปิดแล้ว"',
    },
  ],
  code: '<PriceChange value={-86.10} percent={-0.69} format="both" suffix="วันนี้" />',
  related: ['Chart', 'List row'],
  prev: 'Chip & Signal',
  next: 'Chart',
};
