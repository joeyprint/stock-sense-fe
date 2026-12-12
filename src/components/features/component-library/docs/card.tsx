import type { ComponentProps } from 'react';
import { Card } from '@/components/ui/Card';
import { PriceChange } from '@/components/ui/PriceChange';
import type { ComponentDocData } from './types';

const portfolioValue = (
  <>
    <span className="block text-cap text-muted-foreground">มูลค่าทั้งหมด</span>
    <span className="block text-h3 font-black">$12,400.75</span>
    <PriceChange value={0.42} />
  </>
);

/** Sample card of the Hi-fi board, also the catalog preview. */
export const SampleCard = (props: Omit<ComponentProps<typeof Card>, 'children' | 'asChild'>) => (
  <Card className="w-50" {...props}>
    {portfolioValue}
  </Card>
);

const linkCard = (
  <Card interactive asChild className="w-50">
    <a href="#variants">{portfolioValue}</a>
  </Card>
);

// Content of Hi-fi "Docs · Card". Hi-fi has no States section.
export const cardDoc: ComponentDocData = {
  name: 'Card',
  summary: 'กล่องเนื้อหาหลักของแอป ใช้จัดกลุ่มข้อมูลที่เกี่ยวข้องกัน มุม 16 และเงาบาง',
  hero: <SampleCard />,
  anatomy: {
    preview: <SampleCard />,
    parts: [
      { title: 'Container', detail: 'bg ขาว · มุม 16 · กรอบ 1px' },
      { title: 'เงา', detail: '0 1 2 · 6%' },
      { title: 'Padding', detail: 'มือถือ 16 · desktop 24' },
    ],
  },
  variants: [
    { title: 'Default', caption: 'กรอบ + เงาบาง', preview: <SampleCard /> },
    { title: 'Interactive', caption: 'hover เงาเพิ่ม (ลองชี้)', preview: linkCard },
    { title: 'Tonal', caption: 'ไม่มีกรอบ', preview: <SampleCard variant="tonal" /> },
    { title: 'Outlined', caption: 'ไม่มีเงา', preview: <SampleCard variant="outlined" /> },
  ],
  spec: [
    { property: 'มุมโค้ง', value: '16px', classes: 'rounded-xl' },
    { property: 'กรอบ', value: '1px', classes: 'border border-border' },
    {
      property: 'เงา',
      value: '0 1 2 · 6% · hover 0 6 16 · 12%',
      classes: 'shadow-card · hover:shadow-card-hover',
    },
    { property: 'Padding', value: '16 / 24', classes: 'p-4 / p-6' },
    {
      property: 'ระยะระหว่างการ์ด',
      value: 'มือถือ 16 · tablet / desktop 24',
      classes: 'gap-4 md:gap-6 (หน้าที่วางการ์ดเป็นตัวกำหนด)',
    },
  ],
  usage: [
    { good: true, text: 'ใช้การ์ดจัดกลุ่มเนื้อหาที่เกี่ยวข้องกัน', preview: <SampleCard /> },
    {
      good: false,
      text: 'ซ้อนการ์ดในการ์ดหลายชั้น',
      preview: (
        <Card>
          <Card>
            <Card className="text-small">การ์ด</Card>
          </Card>
        </Card>
      ),
    },
  ],
  a11y: [
    'การ์ดที่กดได้ทั้งใบใช้ลิงก์เดียว ไม่ซ้อนปุ่ม',
    'ถ้าการ์ดเป็น section ให้ใช้ <section> ผ่าน asChild และมีหัวข้อ (heading)',
  ],
  props: [
    {
      name: 'variant',
      type: "'default' | 'tonal' | 'outlined'",
      defaultValue: "'default'",
      description: 'หน้าตาของพื้นและกรอบ',
    },
    {
      name: 'interactive',
      type: 'boolean',
      defaultValue: 'false',
      description: 'hover + focus ใช้คู่กับ asChild และลิงก์',
    },
    { name: 'padding', type: "'m' | 'l'", defaultValue: "'m'", description: '16 / 24' },
    {
      name: 'asChild',
      type: 'boolean',
      defaultValue: 'false',
      description: 'ใช้ element ลูก (Link, section) เป็นตัวการ์ดแทน div',
    },
  ],
  code: '<Card interactive asChild>\n  <Link href="/stocks/AAPL">…</Link>\n</Card>',
  related: ['Portfolio card', 'Bottom sheet & Modal'],
  prev: 'Nav rail & Top nav',
  next: 'Bottom sheet & Modal',
};
