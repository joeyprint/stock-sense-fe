import { NavDemo } from '../components/demos/NavDemo';
import { navProps, navSpec } from './navSpec';
import type { ComponentDocData } from './types';

// The top nav needs a desktop's width, so narrow stages scroll it sideways.
// w-0 min-w-full: fill the stage without pushing it as wide as the nav.
const scrollingTopNav = (
  <div className="w-0 min-w-full overflow-x-auto">
    <NavDemo kind="top" className="min-w-215" />
  </div>
);

/** Shrunk to fit the catalog card. */
export const topNavPicture = (
  <div className="w-215 shrink-0 scale-30">
    <NavDemo kind="top" />
  </div>
);

// Content of Hi-fi "Docs · Nav rail & Top nav". Hi-fi has no States section.
export const navDoc: ComponentDocData = {
  name: 'Nav rail & Top nav',
  summary:
    'เมนูหลักของจอใหญ่: tablet ใช้ nav rail ด้านซ้าย 88px และ desktop ใช้ top nav 72px ที่มีช่องค้นหา autocomplete',
  hero: (
    <>
      <div className="w-0 min-w-full overflow-x-auto xl:overflow-visible">
        <NavDemo kind="top" className="min-w-215" />
      </div>
      <NavDemo kind="rail" />
    </>
  ),
  anatomy: {
    preview: scrollingTopNav,
    parts: [
      { title: 'โลโก้', detail: 'ลิงก์กลับ Overview' },
      { title: 'เมนู', detail: 'แท็บพร้อมเส้นใต้ 3px primary-500' },
      { title: 'ช่องค้นหา', detail: '360px · ช่อง search รับ StockSearch' },
      { title: 'แจ้งเตือน + โปรไฟล์', detail: 'ปุ่มไอคอน 48 · ช่อง actions' },
    ],
  },
  variants: [
    {
      title: 'Nav rail · Tablet',
      caption: 'กว้าง 88 · ไอคอน + label (ลองกด)',
      preview: <NavDemo kind="rail" initial="/search" />,
    },
    {
      title: 'Top nav · Desktop',
      caption: 'สูง 72 · เนื้อหากว้างสุด 1216 (เลื่อนดูได้)',
      preview: scrollingTopNav,
    },
  ],
  spec: navSpec,
  usage: [
    {
      good: true,
      text: 'ใช้ชุดเมนูเดียวกันทุกขนาดจอ เปลี่ยนแค่ตำแหน่ง',
      preview: (
        <p className="text-center text-small text-primary-700">
          Tab bar → Nav rail → Top nav
          <br />
          Overview · ค้นหา · เรียนรู้ · พอร์ต
        </p>
      ),
    },
    {
      good: false,
      text: 'เปลี่ยนชื่อหรือลำดับเมนูตามขนาดจอ',
      preview: (
        <p className="text-center text-small text-primary-700">
          มือถือ: หน้าแรก · หา · พอร์ต
          <br />
          Desktop: Dashboard · Explore · Holdings
        </p>
      ),
    },
  ],
  a11y: [
    'ใช้ <nav aria-label="เมนูหลัก"> + aria-current="page" เหมือน Tab bar',
    'โลโก้อ่านว่า "StockSense หน้าแรก"',
    'skip link "ข้ามไปเนื้อหา" อยู่ใน App Layout · คีย์ลัด / ไปที่ช่องค้นหา (useSlashShortcut)',
  ],
  props: navProps,
  code: '<NavRail items={NAV_ITEMS} active="/" />\n<TopNav items={TOP_NAV_ITEMS} active="/" search={<StockSearch … />} actions={…} />',
  related: ['Tab bar', 'Search & Select'],
  prev: 'Tab bar',
  next: 'Card',
};
