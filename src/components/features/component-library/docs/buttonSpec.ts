import type { ComponentDocData } from './types';

// Spec table and props of Hi-fi "Docs · Button" (plain data, split out to keep files short).
export const buttonSpec: ComponentDocData['spec'] = [
  { property: 'ความสูง', value: 'S 32 · M 40 · L 48', classes: 'h-8 · h-10 · h-12' },
  { property: 'มุมโค้ง', value: '12px', classes: 'rounded-lg' },
  { property: 'Padding แนวนอน', value: 'S 12 · M 16 · L 24', classes: 'px-3 · px-4 · px-6' },
  {
    property: 'ตัวอักษร',
    value: '14 / 16 ตัวหนา 700',
    classes: 'text-small · text-body · font-bold',
  },
  {
    property: 'Contained',
    value: 'bg 500 · text 900 · hover 400',
    classes: 'bg-{c}-500 text-{c}-900 hover:bg-{c}-400',
  },
  {
    property: 'Outlined',
    value: 'border 600 · text 700 · hover bg 50',
    classes: 'border-{c}-600 text-{c}-700 hover:bg-{c}-50',
  },
  { property: 'Text', value: 'text 700 · hover bg 50', classes: 'text-{c}-700 hover:bg-{c}-50' },
  {
    property: 'Disabled',
    value: 'bg gray-100 · text gray-500',
    classes: 'disabled:bg-gray-100 disabled:text-gray-500',
  },
  {
    property: 'Focus ring',
    value: '2px offset 2px',
    classes: 'outline-2 outline-offset-2 outline-primary-700',
  },
];

export const buttonProps: ComponentDocData['props'] = [
  {
    name: 'variant',
    type: "'contained' | 'outlined' | 'text'",
    defaultValue: "'contained'",
    description: 'ระดับความสำคัญ',
  },
  {
    name: 'color',
    type: "'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'",
    defaultValue: "'primary'",
    description: 'สีตามความหมาย',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: 'ความสูง 32 / 40 / 48',
  },
  { name: 'icon', type: 'ReactNode', defaultValue: '–', description: 'ไอคอนหน้าข้อความ' },
  {
    name: 'loading',
    type: 'boolean',
    defaultValue: 'false',
    description: 'แสดง spinner และล็อกปุ่ม',
  },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'ยืดเต็มความกว้าง' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'ปิดการกด' },
  {
    name: 'asChild',
    type: 'boolean',
    defaultValue: 'false',
    description: 'ใช้สไตล์ปุ่มกับลูก เช่น <Link>',
  },
];
