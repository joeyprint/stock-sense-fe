import type { ComponentDocData } from './types';

// Spec and props of Hi-fi "Docs · Nav rail & Top nav" (split out to keep files short).
export const navSpec: ComponentDocData['spec'] = [
  { property: 'Nav rail', value: 'กว้าง 88 · bg ขาว · กรอบขวา 1px', classes: 'w-22 border-r' },
  { property: 'รายการใน rail', value: '72×64 · pill 56×32', classes: 'w-18 min-h-16 · h-8 w-14' },
  { property: 'Top nav', value: 'สูง 72 · padding 0 32', classes: 'h-18 px-8 max-w-7xl' },
  {
    property: 'แท็บที่เลือก',
    value: 'ตัวหนา + เส้นใต้ 3px primary-500',
    classes: 'font-bold border-b-primary-500',
  },
  { property: 'ช่องค้นหา', value: '360 × 48', classes: 'w-90' },
  { property: 'ตำแหน่ง', value: 'ติดขอบจอ · z-index 10', classes: 'App Layout เป็นตัวกำหนด' },
];

export const navProps: ComponentDocData['props'] = [
  {
    name: 'items',
    type: 'NavItem[]',
    defaultValue: '–',
    description: 'NAV_ITEMS (rail) หรือ TOP_NAV_ITEMS (top ไม่มีแท็บค้นหา เพราะมีช่องค้นหาแล้ว)',
  },
  { name: 'active', type: 'string', defaultValue: '–', description: 'href ของหน้าปัจจุบัน' },
  {
    name: 'onSearch',
    type: '() => void',
    defaultValue: '–',
    description: 'NavRail: เปิดค้นหาทับหน้าเดิม แทนการไปหน้า /search',
  },
  { name: 'search', type: 'ReactNode', defaultValue: '–', description: 'TopNav: ช่องค้นหา' },
  { name: 'actions', type: 'ReactNode', defaultValue: '–', description: 'TopNav: ปุ่มไอคอนด้านขวา' },
];
