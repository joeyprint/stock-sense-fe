import { LIBRARY_ROOT, type CatalogGroup } from './catalogItem';

/** What shows data, moves between pages, or holds content. */
export const DISPLAY: CatalogGroup[] = [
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
        href: `${LIBRARY_ROOT}/insight-card`,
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
