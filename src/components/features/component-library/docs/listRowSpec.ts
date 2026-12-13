import type { ComponentDocData } from './types';

// Spec and props of Hi-fi "Docs · List row" (split out to keep files short).
export const listRowSpec: ComponentDocData['spec'] = [
  { property: 'ความสูง', value: '64px', classes: 'min-h-16' },
  { property: 'Padding', value: '12 / 16', classes: 'py-3 px-4' },
  { property: 'เส้นคั่น', value: '1px primary-100', classes: 'border-b border-primary-100' },
  { property: 'Pressed', value: 'bg primary-50', classes: 'active:bg-primary-50' },
  {
    property: 'Inactive',
    value: 'bg gray-50 · ป้าย ⏸ · ถังขยะ',
    classes: 'bg-gray-50 · Chip color="gray"',
  },
  {
    property: 'กราฟย่อ',
    value: '64×22 · 2px',
    classes: 'Sparkline · text-chart-up / text-chart-dn',
  },
  {
    property: 'กล่องกว้าง 512px ขึ้นไป',
    value: '4 คอลัมน์เท่ากัน · กราฟย่อ 96×33 · หัวตารางใช้ <WatchColumns>',
    classes: '@lg:',
  },
];

export const listRowProps: ComponentDocData['props'] = [
  { name: 'ticker / name', type: 'string', defaultValue: '–', description: '' },
  { name: 'price', type: 'number | null', defaultValue: '–', description: 'null แสดง "—"' },
  { name: 'change', type: 'number | null', defaultValue: '–', description: '%' },
  { name: 'spark', type: 'number[]', defaultValue: '[]', description: 'ราคาปิดราว 1 เดือน เก่าไปใหม่' },
  { name: 'signal', type: "'up' | 'hold' | 'dn'", defaultValue: '–', description: '' },
  {
    name: 'status',
    type: "'active' | 'inactive'",
    defaultValue: "'active'",
    description: 'จาก BE',
  },
  {
    name: 'href',
    type: 'string',
    defaultValue: '–',
    description: 'ลิงก์ Stock Details (แถว active)',
  },
  {
    name: 'onOpen',
    type: '() => void',
    defaultValue: '–',
    description: 'แถว inactive: เปิดรายละเอียด',
  },
  {
    name: 'onRemove',
    type: '() => void',
    defaultValue: '–',
    description: 'แสดงปุ่มถังขยะเมื่อ inactive',
  },
];
