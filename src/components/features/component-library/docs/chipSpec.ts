import type { ComponentDocData } from './types';

// Spec and props of Hi-fi "Docs · Chip & Signal" (split out to keep files short).
export const chipSpec: ComponentDocData['spec'] = [
  { property: 'ความสูง', value: '24px', classes: 'h-6' },
  { property: 'มุมโค้ง', value: 'เต็ม', classes: 'rounded-full' },
  { property: 'ตัวอักษร', value: '12px ตัวหนา', classes: 'text-cap font-bold' },
  { property: 'Filled', value: 'bg 500 · text 900', classes: 'bg-{c}-500 text-{c}-900' },
  { property: 'Soft', value: 'bg 50 · text 800', classes: 'bg-{c}-50 text-{c}-800' },
  { property: 'Outlined', value: 'กรอบ 600 · text 700', classes: 'border-{c}-600 text-{c}-700' },
  {
    property: 'สัญญาณ',
    value: 'เข้าเพิ่ม ▲ success · ถือ ~ warning · ควรขาย ▼ error',
    classes: 'text-up bg-up-bg · warning-800 · text-dn bg-dn-bg',
  },
];

export const chipProps: ComponentDocData['props'] = [
  { name: 'children', type: 'ReactNode', defaultValue: '–', description: 'ข้อความ' },
  {
    name: 'color',
    type: "'primary' | … | 'info' | 'gray'",
    defaultValue: "'primary'",
    description: 'Chip เท่านั้น',
  },
  {
    name: 'variant',
    type: "'filled' | 'soft' | 'outlined'",
    defaultValue: "'soft'",
    description: 'Chip เท่านั้น',
  },
  { name: 'icon', type: 'ReactNode', defaultValue: '–', description: 'ไอคอนหน้าข้อความ (Chip)' },
  {
    name: 'kind',
    type: "'up' | 'hold' | 'dn' | 'ai' | 'info'",
    defaultValue: '–',
    description: 'Signal: เลือกไอคอนและสีตามสัญญาณ',
  },
  { name: 'selected', type: 'boolean', defaultValue: '–', description: 'FilterChip: สถานะที่เลือก' },
];
