import type { ComponentDocData } from './types';

// Spec and props of Hi-fi "Docs · Bottom sheet & Modal" (split out to keep files short).
export const sheetSpec: ComponentDocData['spec'] = [
  { property: 'Sheet', value: 'มุมบน 24px · สูงสุด 90% ของจอ', classes: 'rounded-t-2xl' },
  { property: 'Modal', value: 'กว้าง 560 · มุม 16', classes: 'md:w-140 md:rounded-xl' },
  { property: 'Scrim', value: 'gray-900 · 40%', classes: 'bg-gray-900/40' },
  { property: 'เงา', value: '0 16 40 · 25%', classes: 'shadow-sheet' },
  {
    property: 'Animation',
    value: 'sheet เลื่อนขึ้น 250ms · modal fade + scale 200ms',
    classes: 'duration-250 · md:duration-200',
  },
  { property: 'Z-index', value: '40 (Toast อยู่เหนือที่ 50)', classes: 'z-40' },
];

export const sheetProps: ComponentDocData['props'] = [
  { name: 'open', type: 'boolean', defaultValue: '–', description: 'เปิดหรือปิด' },
  {
    name: 'title',
    type: 'ReactNode',
    defaultValue: '–',
    description: 'หัวข้อ (บังคับ) และชื่อที่ screen reader อ่าน',
  },
  {
    name: 'description',
    type: 'ReactNode',
    defaultValue: '–',
    description: 'บรรทัดเล็กใต้หัวข้อ เช่น "ล่าช้า 15 นาที"',
  },
  {
    name: 'actions',
    type: 'ReactNode',
    defaultValue: '–',
    description: 'ปุ่มหรือตัวเลือกท้ายหัว เช่น ช่วงเวลากราฟตอนเต็มจอแนวนอน',
  },
  { name: 'onClose', type: '() => void', defaultValue: '–', description: 'ผู้ใช้ขอปิด' },
  {
    name: 'variant',
    type: "'auto' | 'sheet' | 'modal' | 'full'",
    defaultValue: "'auto'",
    description:
      'auto = sheet บนมือถือ, modal ตั้งแต่ 768px · full = เต็มจอ ใช้กับกราฟ ปุ่มปิดอยู่ซ้าย มีเส้นใต้หัว (J8) · ทุกแบบ: ปุ่มย้อนกลับปิดแค่แผงแล้วอยู่หน้าเดิม (backClosesOnly ปิดได้ถ้าในแผงมีลิงก์ที่พาไปหน้าอื่น)',
  },
  {
    name: 'dismissible',
    type: 'boolean',
    defaultValue: 'true',
    description: 'ปิดเมื่อแตะ scrim',
  },
  {
    name: 'initialFocusRef',
    type: 'RefObject',
    defaultValue: '–',
    description: 'ช่องที่โฟกัสตอนเปิด แทนปุ่มปิด',
  },
];
