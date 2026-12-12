import type { ComponentDocData } from './types';

// Spec and props of Hi-fi "Docs · Alert" (split out to keep files short).
export const alertSpec: ComponentDocData['spec'] = [
  { property: 'Padding', value: '12 / 16', classes: 'py-3 px-4' },
  { property: 'มุมโค้ง', value: '12px', classes: 'rounded-lg' },
  {
    property: 'Soft',
    value: 'bg 50 · กรอบ 100 · ตัวหนังสือ 800',
    classes: 'bg-{c}-50 border-{c}-100 text-{c}-800',
  },
  { property: 'Filled', value: 'bg 500 · ตัวหนังสือ 900', classes: 'bg-{c}-500 text-{c}-900' },
  {
    property: 'Outlined',
    value: 'bg ขาว · กรอบ 600 · ตัวหนังสือ 800',
    classes: 'bg-white border-{c}-600 text-{c}-800',
  },
  {
    property: 'ไอคอน',
    value: 'success check · warning / error alert · info',
    classes: 'Check · TriangleAlert · Info (18px)',
  },
];

export const alertProps: ComponentDocData['props'] = [
  {
    name: 'severity',
    type: "'success' | 'warning' | 'error' | 'info'",
    defaultValue: "'info'",
    description: 'ระดับ',
  },
  {
    name: 'variant',
    type: "'soft' | 'filled' | 'outlined'",
    defaultValue: "'soft'",
    description: 'รูปแบบ',
  },
  { name: 'title', type: 'string', defaultValue: '–', description: 'หัวข้อ' },
  { name: 'children', type: 'ReactNode', defaultValue: '–', description: 'รายละเอียด 1–2 บรรทัด' },
  { name: 'action', type: 'ReactNode', defaultValue: '–', description: 'ปุ่ม Text 1 ปุ่ม' },
  { name: 'onClose', type: '() => void', defaultValue: '–', description: 'แสดงปุ่มปิด' },
];
