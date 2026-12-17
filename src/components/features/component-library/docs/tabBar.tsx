import {
  BellIcon,
  BookOpenIcon,
  ChartPieIcon,
  HouseIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  UserIcon,
} from 'lucide-react';
import { NavDemo } from '../components/demos/NavDemo';
import type { ComponentDocData } from './types';

// Content of Hi-fi "Docs · Tab bar". Hi-fi has no States section.
export const tabBarDoc: ComponentDocData = {
  name: 'Tab bar',
  summary: 'เมนูหลักด้านล่างบนมือถือ 4 แท็บ ติดขอบล่างเสมอ เผื่อ safe area',
  hero: <NavDemo />,
  anatomy: {
    preview: <NavDemo />,
    parts: [
      { title: 'Container', detail: 'สูง 64 + safe area · กรอบบน 1px' },
      { title: 'Indicator', detail: 'pill 52×28 primary-100 รอบไอคอน' },
      { title: 'Icon', detail: '21px' },
      { title: 'Label', detail: '12px · ตัวที่เลือกเป็นตัวหนา' },
    ],
  },
  variants: [
    { title: 'Overview', caption: 'active="/" (ลองกด)', preview: <NavDemo /> },
    { title: 'ค้นหา', caption: 'active="/search"', preview: <NavDemo initial="/search" /> },
    { title: 'พอร์ต', caption: 'active="/portfolio"', preview: <NavDemo initial="/portfolio" /> },
  ],
  spec: [
    {
      property: 'ความสูง',
      value: '64 + safe area ของเครื่อง',
      classes: 'h-16 · pb-[env(safe-area-inset-bottom)]',
    },
    { property: 'Indicator', value: '52×28 · primary-100', classes: 'h-7 w-13 bg-primary-100' },
    { property: 'ไอคอน', value: '21px', classes: 'size-5.25' },
    { property: 'Label', value: '12px · เลือก 700 / ไม่เลือก 400', classes: 'text-cap font-bold' },
    { property: 'จำนวนแท็บ', value: '4 (สูงสุด 5)', classes: 'auto-cols-fr grid-flow-col' },
    { property: 'ตำแหน่ง', value: 'ติดขอบล่าง · z-index 10', classes: 'App Layout เป็นตัวกำหนด' },
  ],
  usage: [
    { good: true, text: 'ใช้ 4 แท็บ แต่ละแท็บมีทั้งไอคอนและข้อความ', preview: <NavDemo /> },
    {
      good: false,
      text: 'ใส่เกิน 5 แท็บ หรือมีแต่ไอคอน',
      preview: (
        <div className="flex max-w-full justify-between gap-1 rounded-lg border border-border bg-white px-3 py-2 sm:gap-4 [&_svg]:size-5">
          <HouseIcon aria-hidden />
          <SearchIcon aria-hidden />
          <BookOpenIcon aria-hidden />
          <ChartPieIcon aria-hidden />
          <BellIcon aria-hidden />
          <UserIcon aria-hidden />
          <SlidersHorizontalIcon aria-hidden />
        </div>
      ),
    },
  ],
  a11y: [
    'ใช้ <nav aria-label="เมนูหลัก"> และ aria-current="page"',
    'แต่ละแท็บสูง 64 (ขั้นต่ำ 48)',
    'เมื่อคีย์บอร์ดเปิด คีย์บอร์ดของเครื่องจะทับ Tab bar เอง',
  ],
  props: [
    {
      name: 'items',
      type: '{ icon, label, href }[]',
      defaultValue: '–',
      description: '4 รายการ ใช้ NAV_ITEMS',
    },
    {
      name: 'active',
      type: 'string',
      defaultValue: '–',
      description: 'href ของแท็บปัจจุบัน ไม่ใส่ = ไม่มีแท็บไหนถูกเลือก',
    },
  ],
  code: '<TabBar items={NAV_ITEMS} active="/search" />',
  related: ['Nav rail & Top nav', 'Icon button & FAB'],
  prev: 'Insight card',
  next: 'Nav rail & Top nav',
};
