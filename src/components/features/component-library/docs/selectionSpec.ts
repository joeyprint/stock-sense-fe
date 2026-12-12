import type { ComponentDocData } from './types';

// Spec table and props of Hi-fi "Docs · Checkbox · Radio · Switch".
export const selectionSpec: ComponentDocData['spec'] = [
  {
    property: 'Checkbox',
    value: '20px · มุม 4 · กรอบ 2px primary-600',
    classes: 'size-5 rounded-sm border-2 border-primary-600',
  },
  {
    property: 'เลือกแล้ว',
    value: 'bg primary-500 · เครื่องหมาย primary-900',
    classes: 'data-[state=checked]:bg-primary-500 text-primary-900',
  },
  {
    property: 'Radio',
    value: '20px วงกลม · จุดใน 10px',
    classes: 'size-5 rounded-full · size-2.5 bg-primary-500',
  },
  {
    property: 'Switch',
    value: '44×24 · ปุ่ม 20 · เปิด primary-500 · ปิด gray-300',
    classes: 'h-6 w-11 · bg-primary-500 / bg-gray-300',
  },
  {
    property: 'Disabled',
    value: 'gray-300 · label gray-500',
    classes: 'disabled:border-gray-300 text-gray-500',
  },
  { property: 'แถว', value: 'สูง 48 · ห่าง 12', classes: 'min-h-12 gap-3' },
];

export const selectionProps: ComponentDocData['props'] = [
  {
    name: 'checked',
    type: "boolean | 'mixed'",
    defaultValue: 'false',
    description: 'สถานะ (Radio ใช้ value)',
  },
  { name: 'label', type: 'string', defaultValue: '–', description: 'ข้อความ (บังคับ)' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'ปิดการเลือก' },
  {
    name: 'onChange',
    type: '(value) => void',
    defaultValue: '–',
    description: 'Checkbox/Switch ได้ boolean · Radio ได้ value',
  },
  {
    name: 'legend · options',
    type: 'string · { value, label }[]',
    defaultValue: '–',
    description: 'เฉพาะ RadioGroup',
  },
];
