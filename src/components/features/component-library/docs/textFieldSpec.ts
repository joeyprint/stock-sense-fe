import type { ComponentDocData } from './types';

// Spec table and props of Hi-fi "Docs · Text field".
export const textFieldSpec: ComponentDocData['spec'] = [
  { property: 'ความสูง', value: '48px', classes: 'h-12' },
  { property: 'มุมโค้ง', value: '12px', classes: 'rounded-lg' },
  {
    property: 'กรอบ',
    value: '1px line · focus 2px primary-500',
    classes: 'border-gray-200 · focus-within:inset-ring-primary-500',
  },
  {
    property: 'วงแสง focus',
    value: '4px primary-100',
    classes: 'focus-within:ring-4 ring-primary-100',
  },
  {
    property: 'Error',
    value: 'กรอบ 2px error-600 · ข้อความ error-700',
    classes: 'inset-ring-error-600 · text-error-700',
  },
  {
    property: 'Disabled',
    value: 'bg gray-50 · กรอบ gray-200 · ข้อความ gray-500',
    classes: 'bg-gray-50 text-gray-500',
  },
  { property: 'ค่า', value: '16px (ป้องกัน iOS ซูม)', classes: 'text-body' },
  { property: 'Label', value: '14px ตัวหนา', classes: 'text-small font-bold' },
];

export const textFieldProps: ComponentDocData['props'] = [
  { name: 'label', type: 'string', defaultValue: '–', description: 'ข้อความเหนือช่อง (บังคับ)' },
  {
    name: 'value / defaultValue',
    type: 'string',
    defaultValue: '–',
    description: 'ค่า (ใช้ attribute ของ <input> ได้ทุกตัว)',
  },
  { name: 'placeholder', type: 'string', defaultValue: '–', description: 'ตัวอย่างรูปแบบ' },
  { name: 'helper', type: 'string', defaultValue: '–', description: 'คำอธิบายใต้ช่อง' },
  { name: 'error', type: 'string', defaultValue: '–', description: 'ข้อความ error (แทน helper)' },
  {
    name: 'prefixIcon / suffix',
    type: 'ReactNode',
    defaultValue: '–',
    description: 'ไอคอนหน้า / หน่วยท้าย',
  },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'ปิดการแก้ไข' },
];
