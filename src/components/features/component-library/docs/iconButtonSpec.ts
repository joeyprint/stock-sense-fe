import type { ComponentDocData } from './types';

// Spec table and props of Hi-fi "Docs · Icon button & FAB" (plain data, split out to keep files short).
export const iconButtonSpec: ComponentDocData['spec'] = [
  { property: 'ขนาดปุ่มไอคอน', value: '48×48 · ไอคอน 22', classes: 'size-12 · [&_svg]:size-5.5' },
  { property: 'มุมโค้ง', value: '12px', classes: 'rounded-lg' },
  { property: 'สีไอคอน', value: 'primary-800', classes: 'text-primary-800' },
  {
    property: 'Toggle เปิด',
    value: 'bg secondary-50 · ไอคอน secondary-500',
    classes: 'pressed → bg-secondary-50 text-secondary-500',
  },
  { property: 'FAB', value: 'สูง 56 · padding 16 / 24', classes: 'h-14 pl-4 pr-6' },
  {
    property: 'FAB สี',
    value: 'bg secondary-500 · ตัวหนังสือ secondary-900',
    classes: 'bg-secondary-500 text-secondary-900',
  },
  {
    property: 'FAB ตำแหน่ง',
    value: 'มือถือ ขวา 16 เหนือ tab bar 16 · tablet 24 · desktop 32',
    classes: 'ตั้งใน App Layout',
  },
  { property: 'Z-index', value: 'FAB 20', classes: 'z-20 (ตั้งใน App Layout)' },
];

export const iconButtonProps: ComponentDocData['props'] = [
  { name: 'icon', type: 'ReactNode', defaultValue: '–', description: 'ไอคอน' },
  {
    name: 'label',
    type: 'string',
    defaultValue: '–',
    description: 'ข้อความสำหรับ screen reader (บังคับ) · IconButton',
  },
  {
    name: 'variant',
    type: "'ghost' | 'tonal' | 'danger'",
    defaultValue: "'ghost'",
    description: 'รูปแบบ · IconButton',
  },
  {
    name: 'pressed',
    type: 'boolean',
    defaultValue: '–',
    description: 'ใช้กับปุ่ม toggle · IconButton',
  },
  {
    name: 'extended',
    type: 'boolean',
    defaultValue: 'true',
    description: 'FAB แสดงข้อความ · Fab',
  },
];
