import type { ComponentDocData } from './types';

// Spec table and props of Hi-fi "Docs · Search & Select".
export const searchSpec: ComponentDocData['spec'] = [
  { property: 'ความสูงช่อง', value: '48px', classes: 'h-12' },
  { property: 'Dropdown', value: 'ห่างช่อง 4 · มุม 12 · padding 4', classes: 'mt-1 rounded-lg p-1' },
  { property: 'เงา dropdown', value: '0 12 28 · 16%', classes: 'shadow-dropdown' },
  { property: 'แถว', value: 'สูง 48 · แถวที่เลือก primary-50', classes: 'min-h-12 bg-primary-50' },
  {
    property: 'คีย์ลัด desktop',
    value: 'กด / เพื่อโฟกัส',
    classes: 'useSlashShortcut (แป้นไทยใช้ปุ่มเดียวกัน)',
  },
  { property: 'Debounce', value: '250ms', classes: 'ทำใน query hook เช่น useStocksSearch' },
  { property: 'Z-index', value: '30', classes: 'z-30' },
];

export const searchProps: ComponentDocData['props'] = [
  {
    name: 'label',
    type: 'string',
    defaultValue: '–',
    description: 'สิ่งที่ค้นหา สำหรับ screen reader (บังคับ)',
  },
  { name: 'value', type: 'string', defaultValue: '–', description: 'คำค้น' },
  {
    name: 'onValueChange',
    type: '(value) => void',
    defaultValue: '–',
    description: 'พิมพ์หรือกดคำค้นล่าสุด',
  },
  {
    name: 'results',
    type: 'AutocompleteOption[]',
    defaultValue: '–',
    description: 'ผลของคำค้นปัจจุบัน (มาจาก query hook)',
  },
  {
    name: 'status',
    type: "'idle' | 'loading' | 'success' | 'error'",
    defaultValue: '–',
    description: 'สถานะการค้นหา',
  },
  { name: 'recent', type: 'string[]', defaultValue: '[]', description: 'คำค้นล่าสุด' },
  {
    name: 'onSelect',
    type: '(option) => void',
    defaultValue: '–',
    description: 'เปิด Stock Details',
  },
  {
    name: 'highlightFirst',
    type: 'boolean',
    defaultValue: 'false',
    description: 'กด Enter แล้วเลือกผลแรกได้เลย',
  },
  {
    name: 'renderAction',
    type: '(option) => ReactNode',
    defaultValue: '–',
    description: 'ปุ่มท้ายแถว เช่น ดาว Watchlist',
  },
  {
    name: 'placeholder / emptyHint',
    type: 'string',
    defaultValue: "'ค้นหา' / 'ลองพิมพ์คำอื่น'",
    description: 'ข้อความในช่องว่าง / คำแนะนำเมื่อไม่พบ',
  },
  {
    name: 'maxLength / autoFocus',
    type: 'number / boolean',
    defaultValue: '–',
    description: 'เหมือน input ทั่วไป',
  },
  {
    name: 'inputRef',
    type: 'Ref<HTMLInputElement>',
    defaultValue: '–',
    description: 'ใช้สั่งโฟกัส เช่น useSlashShortcut',
  },
  {
    name: 'hint / footer',
    type: 'ReactNode',
    defaultValue: '–',
    description: 'ปุ่มลัดในช่องว่าง / คำอธิบายใต้รายการ',
  },
];
