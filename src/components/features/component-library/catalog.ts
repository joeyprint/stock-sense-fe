export const LIBRARY_ROOT = '/components-library';

// The 20 components of the Hi-fi overview. href = built and shown on its page; none = planned.
export type CatalogItem = { name: string; description: string; meta: string; href?: string };
export type CatalogGroup = { group: string; note: string; items: CatalogItem[] };

export const CATALOG: CatalogGroup[] = [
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
  {
    group: 'Data display',
    note: 'แสดงข้อมูลหุ้นและพอร์ต',
    items: [
      {
        name: 'Chip & Signal',
        description: 'ป้ายสถานะและสัญญาณซื้อ ถือ ขาย',
        meta: '3 variant · 6 สี · 5 สัญญาณ',
        href: `${LIBRARY_ROOT}/chip`,
      },
      {
        name: 'Price change',
        description: 'ราคาขึ้นลง สีคู่ ▲▼ เสมอ',
        meta: 'ขึ้น · ลง · ไม่เปลี่ยน',
        href: `${LIBRARY_ROOT}/price-change`,
      },
      {
        name: 'Chart',
        description: 'กราฟราคาพร้อมช่วงเวลา',
        meta: 'เส้น · แท่งเทียน',
        href: `${LIBRARY_ROOT}/chart`,
      },
      { name: 'Portfolio card', description: 'การ์ดมูลค่าพอร์ตสไตล์บัตร', meta: 'มือถือ · desktop' },
      {
        name: 'List row',
        description: 'แถวหุ้นใน Watchlist รวมแบบ inactive',
        meta: 'default · inactive · loading',
        href: `${LIBRARY_ROOT}/list-row`,
      },
      {
        name: 'Insight card',
        description: 'การ์ดสรุปจาก AI พร้อมเหตุผล',
        meta: '3 สัญญาณ · มีเหตุผลเสมอ',
      },
    ],
  },
  {
    group: 'Navigation',
    note: 'เมนูของแต่ละขนาดจอ',
    items: [
      {
        name: 'Tab bar',
        description: 'เมนูล่าง 4 แท็บบนมือถือ',
        meta: 'Mobile',
        href: `${LIBRARY_ROOT}/tab-bar`,
      },
      {
        name: 'Nav rail & Top nav',
        description: 'เมนูซ้ายของ tablet และเมนูบนของ desktop',
        meta: 'Tablet · Desktop',
        href: `${LIBRARY_ROOT}/nav`,
      },
    ],
  },
  {
    group: 'Surfaces',
    note: 'พื้นผิวและป๊อปอัป',
    items: [
      {
        name: 'Card',
        description: 'กล่องเนื้อหาหลัก มุม 16 เงาบาง',
        meta: '3 แบบ',
        href: `${LIBRARY_ROOT}/card`,
      },
      {
        name: 'Bottom sheet & Modal',
        description: 'ป๊อปอัปบนมือถือและบนจอใหญ่',
        meta: 'sheet · modal 560',
        href: `${LIBRARY_ROOT}/sheet`,
      },
    ],
  },
];

const ALL_COMPONENTS = CATALOG.flatMap(({ group, items }) =>
  items.map((item) => ({ ...item, group })),
);

/** Look a component up by its Hi-fi name (for breadcrumbs, related links, prev/next). */
export const findComponent = (name: string) =>
  ALL_COMPONENTS.find((component) => component.name === name);
