import { LIBRARY_ROOT, type CatalogGroup } from './catalogItem';

/** What people press, fill in, or get told. */
export const CONTROLS: CatalogGroup[] = [
  {
    group: 'Actions',
    note: 'ปุ่มและการกระทำ',
    items: [
      {
        name: 'Button',
        description: 'ปุ่มหลัก ปุ่มรอง และปุ่มข้อความ',
        meta: '3 variant · 6 สี · 3 ขนาด',
        href: `${LIBRARY_ROOT}/button`,
      },
      {
        name: 'Icon button & FAB',
        description: 'ปุ่มไอคอน 48×48 และปุ่มลอยถาม AI',
        meta: '4 แบบ · active / disabled',
        href: `${LIBRARY_ROOT}/icon-button`,
      },
    ],
  },
  {
    group: 'Inputs & Selection',
    note: 'ช่องกรอกและตัวเลือก',
    items: [
      {
        name: 'Text field',
        description: 'ช่องกรอกพร้อม label helper และ error',
        meta: '5 state · prefix / suffix',
        href: `${LIBRARY_ROOT}/text-field`,
      },
      {
        name: 'Search & Select',
        description: 'Autocomplete ค้นหา เลือกวันที่ และ dropdown',
        meta: '3 แบบ',
        href: `${LIBRARY_ROOT}/search`,
      },
      {
        name: 'Checkbox · Radio · Switch',
        description: 'ตัวเลือกเปิดปิดและเลือกหลายข้อ',
        meta: '3 component · 4 state',
        href: `${LIBRARY_ROOT}/selection`,
      },
      {
        name: 'Segmented control',
        description: 'สลับช่วงเวลาหรือมุมมอง',
        meta: '2–5 ตัวเลือก',
        href: `${LIBRARY_ROOT}/segmented`,
      },
    ],
  },
  {
    group: 'Feedback',
    note: 'บอกสถานะให้ผู้ใช้รู้',
    items: [
      {
        name: 'Alert',
        description: 'ข้อความแจ้งในหน้า 4 ระดับ',
        meta: '3 variant · 4 สี',
        href: `${LIBRARY_ROOT}/alert`,
      },
      {
        name: 'Toast',
        description: 'แจ้งผลสั้นๆ พร้อมปุ่มเลิกทำ',
        meta: 'หาย 4 วิ · มี action ได้ 1 ปุ่ม',
        href: `${LIBRARY_ROOT}/toast`,
      },
      {
        name: 'Skeleton',
        description: 'โครงตอนโหลด รูปทรงเหมือนของจริง',
        meta: 'shimmer 1.4 วิ',
        href: `${LIBRARY_ROOT}/skeleton`,
      },
      {
        name: 'Empty state',
        description: 'ภาพประกอบ Lottie + ปุ่มเดียว',
        meta: '6 หน้าจอ · Lottie',
        href: `${LIBRARY_ROOT}/empty-state`,
      },
    ],
  },
];
