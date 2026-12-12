import { PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import type { ComponentDocData } from './types';

const addStock = (
  <Button size="sm" icon={<PlusIcon />}>
    เพิ่มหุ้น
  </Button>
);

export const emptyWatchlist = (
  <EmptyState
    illustration="watchlist"
    title="ยังไม่มีหุ้นใน Watchlist"
    description="เพิ่มหุ้นที่สนใจ แล้วจะเห็นราคาและสัญญาณที่นี่"
    action={addStock}
    headingLevel={3}
  />
);

const emptyPortfolio = (
  <EmptyState
    illustration="portfolio"
    title="ยังไม่มีพอร์ต"
    description="บันทึกการซื้อครั้งแรก"
    action={<Button size="sm">บันทึกการซื้อ</Button>}
    headingLevel={3}
  />
);

// Content of Hi-fi "Docs · Empty state". Hi-fi has no States section.
export const emptyStateDoc: ComponentDocData = {
  name: 'Empty state',
  summary: 'หน้าตอนยังไม่มีข้อมูล บอกว่าทำไมว่าง และพาไปทำขั้นต่อไปด้วยปุ่มเดียว',
  hero: emptyWatchlist,
  anatomy: {
    preview: (
      <EmptyState
        illustration="watchlist"
        title="ยังไม่มีหุ้นใน Watchlist"
        description="เพิ่มหุ้นที่สนใจ"
        action={addStock}
        headingLevel={3}
      />
    ),
    parts: [
      { title: 'ภาพประกอบ', detail: 'Lottie 200 × 136–160 · loop · สีจาก token' },
      { title: 'หัวข้อ', detail: '18px ตัวหนา · บอกสถานะ' },
      { title: 'คำอธิบาย', detail: '1 บรรทัด · บอกประโยชน์' },
      { title: 'ปุ่ม', detail: 'Contained 1 ปุ่ม (ไม่บังคับ)' },
    ],
  },
  variants: [
    {
      title: 'Watchlist',
      preview: (
        <EmptyState
          illustration="watchlist"
          title="ยังไม่มีหุ้น"
          description="เพิ่มหุ้นที่สนใจ"
          action={addStock}
          headingLevel={3}
        />
      ),
    },
    {
      title: 'ค้นหาไม่พบ',
      caption: 'ไม่มีปุ่ม',
      preview: (
        <EmptyState
          illustration="search"
          title='ไม่พบ "NVX"'
          description="ลองพิมพ์ชื่อบริษัท"
          headingLevel={3}
        />
      ),
    },
    { title: 'Portfolio', preview: emptyPortfolio },
    {
      title: 'แจ้งเตือน',
      preview: (
        <EmptyState
          illustration="notif"
          title="ไม่มีแจ้งเตือนใหม่"
          description="เราจะบอกเมื่อมีสัญญาณ"
          headingLevel={3}
        />
      ),
    },
  ],
  spec: [
    {
      property: 'ภาพประกอบ',
      value: 'Lottie 200 × 160 (Watchlist) · 200 × 136 (ค้นหา) · ที่ยังไม่มีไฟล์ใช้ไอคอนในวงกลม 72',
      classes: 'h-40 w-50 · h-34 w-50 · size-18',
    },
    { property: 'หัวข้อ', value: '18px ตัวหนา', classes: 'text-sub' },
    { property: 'คำอธิบาย', value: '14px primary-700', classes: 'text-small text-primary-700' },
    { property: 'ระยะ', value: 'ภาพ → หัวข้อ 16 · หัวข้อ → ปุ่ม 16', classes: 'mt-4' },
    { property: 'Reduce motion', value: 'แสดงเฟรมแรกนิ่ง', classes: '–' },
  ],
  usage: [
    { good: true, text: 'บอกเหตุผลที่ว่างและปุ่มเดียวที่พาไปต่อ', preview: emptyPortfolio },
    {
      good: false,
      text: 'เขียนแค่ "ไม่มีข้อมูล" โดยไม่บอกว่าทำอะไรต่อ',
      preview: <p className="text-small text-muted-foreground">ไม่มีข้อมูล</p>,
    },
  ],
  a11y: [
    'ภาพประกอบเป็น aria-hidden เพราะหัวข้อบอกครบแล้ว',
    'หัวข้อเป็น heading ตั้งระดับให้ตรงกับหน้าด้วย headingLevel',
    'Lottie หยุดที่เฟรมแรกเมื่อผู้ใช้ตั้ง Reduce motion',
  ],
  props: [
    {
      name: 'illustration',
      type: "'watchlist' | 'search' | 'search-start' | 'portfolio' | 'notif' | 'soon'",
      defaultValue: '–',
      description: 'ภาพประกอบ',
    },
    { name: 'title', type: 'string', defaultValue: '–', description: 'บอกสถานะ' },
    { name: 'description', type: 'string', defaultValue: '–', description: 'บอกประโยชน์ 1 บรรทัด' },
    { name: 'action', type: 'ReactNode', defaultValue: '–', description: 'ปุ่ม Contained 1 ปุ่ม' },
    { name: 'headingLevel', type: '2 | 3', defaultValue: '2', description: 'ระดับ heading ในหน้า' },
  ],
  code: '<EmptyState illustration="watchlist" title="ยังไม่มีหุ้นใน Watchlist"\n  action={<Button icon={<PlusIcon />}>เพิ่มหุ้น</Button>} />',
  related: ['Skeleton', 'Button'],
  prev: 'Skeleton',
  next: 'Chip & Signal',
};
