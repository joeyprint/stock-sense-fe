// Content of Hi-fi "Foundations · App Layout", as built in src/components/layout.

export const BREAKPOINTS = [
  { property: 'ความกว้าง', mobile: '< 768', tablet: '768–1279', desktop: '≥ 1280' },
  { property: 'Tailwind', mobile: 'ไม่มี prefix', tablet: 'md:', desktop: 'xl:' },
  {
    property: 'Grid',
    mobile: '4 คอลัมน์ · margin 16 · gutter 16',
    tablet: '8 คอลัมน์ · margin 24 · gutter 24',
    desktop: '12 คอลัมน์ · margin 32 · gutter 24 · กว้างสุด 1216',
  },
  {
    property: 'เมนูหลัก',
    mobile: 'Tab bar ล่าง 64 + safe area',
    tablet: 'Nav rail ซ้าย 88',
    desktop: 'Top nav 72',
  },
  {
    property: 'Header',
    mobile: 'Top bar 56 · ปุ่มย้อนกลับ 48',
    tablet: 'Header 72 · ช่องค้นหา 280',
    desktop: 'อยู่ใน top nav',
  },
  {
    property: 'ค้นหา (F2)',
    mobile: 'เต็มหน้าจอ',
    tablet: 'Modal กลางจอ',
    desktop: 'Autocomplete ใต้ช่องค้นหา',
  },
  {
    property: 'ป๊อปอัป / ฟอร์ม',
    mobile: 'Bottom sheet · มุมบน 24',
    tablet: 'Modal กว้าง 560',
    desktop: 'Modal กว้าง 560',
  },
  {
    property: 'FAB ถาม AI',
    mobile: 'ขวาล่าง เหนือ tab bar 16',
    tablet: 'ขวาล่าง 24',
    desktop: 'ขวาล่าง 32 · ซ่อนเมื่อเปิดแชท',
  },
  {
    property: 'แชท AI',
    mobile: 'หน้า /chat เต็มจอ · ไม่มีเมนู',
    tablet: 'หน้า /chat เต็มจอ · ไม่มีเมนู',
    desktop: 'แผงขวา 400 · เนื้อหาหดให้',
  },
  {
    property: 'แจ้งเตือน',
    mobile: 'หน้า /notifications',
    tablet: 'หน้า /notifications',
    desktop: 'กล่องใต้กระดิ่ง 360 · ดูทั้งหมดที่ /notifications',
  },
];

type Section = { name: string; tablet: 4 | 8; desktop: 4 | 6 | 8 | 12 };

/** Columns each section takes; phones always use all 4. */
export const PAGE_COLUMNS: { page: string; note?: string; sections: Section[] }[] = [
  {
    page: 'Overview',
    note: 'การ์ดพอร์ตและ AI Insights ซ่อนไว้ก่อน',
    sections: [{ name: 'Watchlist', tablet: 8, desktop: 12 }],
  },
  {
    page: 'รายละเอียดหุ้น',
    sections: [
      { name: 'ราคา + กราฟ', tablet: 8, desktop: 12 },
      { name: 'สัญญาณ', tablet: 4, desktop: 6 },
      { name: 'ความเสี่ยง', tablet: 4, desktop: 6 },
    ],
  },
  {
    page: 'Portfolio',
    note: 'Phase 2',
    sections: [
      { name: 'สรุปพอร์ต', tablet: 8, desktop: 12 },
      { name: 'หุ้นที่ถือ', tablet: 4, desktop: 8 },
      { name: 'แผน DCA', tablet: 4, desktop: 4 },
    ],
  },
];

export const LAYERS = [
  { zIndex: 0, name: 'เนื้อหา', note: 'เลื่อนได้เฉพาะส่วนนี้' },
  { zIndex: 9, name: 'แผงแชท', note: 'อยู่ใต้รายการค้นหาของ Top nav' },
  { zIndex: 10, name: 'Header / Tab bar / Rail / Top nav', note: 'ติดขอบ' },
  { zIndex: 20, name: 'FAB ถาม AI', note: 'ลอยเหนือเนื้อหา' },
  { zIndex: 30, name: 'Dropdown · กล่องแจ้งเตือน', note: 'ปิดเมื่อแตะข้างนอกหรือกด Esc' },
  { zIndex: 40, name: 'Scrim + Bottom sheet / Modal', note: 'ล็อกการเลื่อนข้างหลัง' },
  { zIndex: 50, name: 'Toast', note: 'ล่างกลาง เหนือ tab bar' },
];

export const LAYOUT_RULES = [
  'เผื่อ safe area ด้วย env(safe-area-inset-*) บนมือถือที่มีรอยบาก',
  'เมนูและ header ไม่เลื่อนตามเนื้อหา',
  'ข้อความยาวกว้างไม่เกิน 720 เพื่ออ่านง่าย',
  'พื้นที่กดขั้นต่ำ 48×48 ทุกขนาดจอ',
  'ระยะห่างใช้ชุด 4 · 8 · 12 · 16 · 24 · 32 · 48',
  'เปลี่ยน layout ตาม breakpoint เท่านั้น ระหว่างนั้นให้คอลัมน์ยืดตามจอ',
];

export const PAGE_CODE = `// src/app/(app)/stocks/[symbol]/page.tsx
<Page title="NVDA" backHref="/">
  …เนื้อหา…
</Page>`;
