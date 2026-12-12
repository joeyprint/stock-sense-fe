import { LoaderCircleIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Lottie } from '@/components/ui/Lottie';
import { Skeleton } from '@/components/ui/Skeleton';
import type { ComponentDocData } from './types';

/** The loading box: aria-busy plus one label for screen readers, as the Hi-fi a11y notes ask. */
function Loading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div aria-busy="true" className={className}>
      <span className="sr-only">กำลังโหลด</span>
      {children}
    </div>
  );
}

const card = (
  <Loading className="flex w-full max-w-80 flex-col gap-3 rounded-xl border border-border bg-white p-3">
    <div className="flex items-center gap-3">
      <Skeleton variant="circle" width={36} />
      <Skeleton lines={2} width="60%" />
    </div>
    <Skeleton variant="rect" height={48} />
  </Loading>
);

export const watchlistRow = (
  <Loading className="flex w-full items-center gap-3 rounded-xl bg-white p-3">
    <Skeleton variant="rect" width={40} height={32} />
    <Skeleton lines={2} width="30%" />
    <Skeleton variant="rect" width={48} height={24} className="ml-auto" />
  </Loading>
);

// Content of Hi-fi "Docs · Skeleton". Hi-fi has no States section.
export const skeletonDoc: ComponentDocData = {
  name: 'Skeleton',
  summary: 'โครงหน้าตอนโหลดข้อมูล ใช้รูปทรงเดียวกับของจริง ผู้ใช้จะรู้ว่ากำลังจะเห็นอะไร',
  hero: card,
  anatomy: {
    preview: card,
    parts: [
      { title: 'Avatar / โลโก้', detail: 'วงกลม 36' },
      { title: 'บรรทัดข้อความ', detail: 'สูง 10–12 · มุม 8 · กว้าง 40–60%' },
      { title: 'บล็อก', detail: 'กราฟหรือรูป · มุม 8' },
    ],
  },
  variants: [
    {
      title: 'บรรทัดข้อความ',
      preview: (
        <Loading className="w-full">
          <Skeleton lines={3} width="80%" />
        </Loading>
      ),
    },
    { title: 'แถว Watchlist', preview: watchlistRow },
    {
      title: 'กราฟ',
      caption: 'ใช้เส้นวาดตัวเอง (Lottie)',
      preview: (
        <Loading className="w-full">
          <Lottie src="/lottie/chart-loading.json" className="mx-auto h-20" />
        </Loading>
      ),
    },
  ],
  spec: [
    {
      property: 'สี',
      value: 'gray-200 ↔ gray-100',
      classes: 'from-gray-200 via-gray-100 to-gray-200',
    },
    { property: 'Animation', value: 'shimmer 1.4 วิ ease-in-out', classes: 'animate-shimmer' },
    { property: 'มุมโค้ง', value: 'ข้อความ 8 · วงกลม 50%', classes: 'rounded-md · rounded-full' },
    { property: 'ขนาด', value: 'ข้อความสูง 12 · วงกลม 36', classes: 'h-3 · size-9' },
    {
      property: 'Reduce motion',
      value: 'หยุด animation เป็นสีพื้นนิ่ง',
      classes: 'motion-reduce:animate-none',
    },
    { property: 'แสดงเมื่อ', value: 'โหลดนานกว่า 300ms', classes: 'ตัดสินใน container' },
  ],
  usage: [
    { good: true, text: 'ใช้รูปทรงและขนาดเดียวกับเนื้อหาจริง', preview: watchlistRow },
    {
      good: false,
      text: 'ใช้ spinner กลางจอทั้งหน้า ผู้ใช้ไม่รู้ว่าจะเห็นอะไร',
      preview: <LoaderCircleIcon className="size-8 animate-spin text-primary-400" aria-hidden />,
    },
  ],
  a11y: [
    'Skeleton มี aria-hidden ในตัว ใส่ aria-busy="true" ที่กล่องที่กำลังโหลด',
    'ประกาศ "กำลังโหลด" ให้ screen reader ครั้งเดียวต่อกล่อง (sr-only)',
    'ปิด shimmer เมื่อผู้ใช้ตั้ง Reduce motion (motion-reduce)',
  ],
  props: [
    {
      name: 'variant',
      type: "'text' | 'circle' | 'rect'",
      defaultValue: "'text'",
      description: 'รูปทรง',
    },
    {
      name: 'width / height',
      type: 'number | string',
      defaultValue: '–',
      description: 'ตัวเลขเป็น px หรือ CSS เช่น "60%"',
    },
    {
      name: 'lines',
      type: 'number',
      defaultValue: '1',
      description: 'จำนวนบรรทัด (text) บรรทัดสุดท้ายสั้นกว่า',
    },
  ],
  code: '<div aria-busy="true">\n  <span className="sr-only">กำลังโหลด</span>\n  <Skeleton variant="circle" width={36} />\n  <Skeleton lines={2} />\n</div>',
  related: ['Empty state', 'List row'],
  prev: 'Toast',
  next: 'Empty state',
};
