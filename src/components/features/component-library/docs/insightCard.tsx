import { InsightCard } from '@/components/shared/InsightCard';
import type { ComponentDocData } from './types';

const reason = 'ราคายืนเหนือเส้นเฉลี่ย 50 วัน และ MACD เพิ่งตัดขึ้น';
const sample = (
  <InsightCard ticker="NVDA" signal="ADD" summary={reason} href="#" className="w-full max-w-80" />
);

// Content of Hi-fi "Docs · Insight card".
export const insightCardDoc: ComponentDocData = {
  name: 'Insight card',
  summary: 'การ์ดสรุปจาก AI ต่อหุ้น 1 ตัว บอกสัญญาณ เหตุผลสั้นๆ และพาไปดูเหตุผลเต็ม ทุกการ์ดต้องมีเหตุผลเสมอ',
  hero: sample,
  anatomy: {
    preview: sample,
    parts: [
      { title: 'Ticker', detail: '14px ตัวหนา' },
      { title: 'สัญญาณ', detail: 'Signal chip' },
      { title: 'เหตุผล', detail: '14px ไม่เกิน 2 บรรทัด' },
      { title: 'ป้าย AI', detail: 'secondary-700 + ไอคอน spark' },
    ],
  },
  variants: [
    {
      title: 'เข้าเพิ่ม',
      preview: <InsightCard ticker="NVDA" signal="ADD" summary={reason} href="#" />,
    },
    { title: 'ถือ', preview: <InsightCard ticker="AAPL" signal="HOLD" summary={reason} href="#" /> },
    {
      title: 'ระวัง',
      preview: <InsightCard ticker="AMD" signal="CAUTION" summary={reason} href="#" />,
    },
    {
      title: 'มี footer',
      caption: 'change: เปลี่ยนแปลงวันนั้น + ดูเหตุผล แทนป้าย AI',
      preview: (
        <InsightCard ticker="TSLA" signal="CAUTION" summary={reason} href="#" change={-2.14} />
      ),
    },
  ],
  spec: [
    { property: 'Container', value: 'การ์ด · padding 16 · มุม 12', classes: 'Card · rounded-lg p-4' },
    { property: 'ป้าย AI', value: 'secondary-700', classes: 'text-secondary-700' },
    { property: 'เหตุผล', value: '2 บรรทัด ตัดด้วย …', classes: 'line-clamp-2 text-small' },
    { property: 'Footer', value: 'เปลี่ยนแปลง + ดูเหตุผล', classes: 'PriceChange · border-t' },
  ],
  usage: [
    { good: true, text: 'มีเหตุผลที่ตรวจสอบได้ทุกครั้ง', preview: sample },
    {
      good: false,
      text: 'บอกแค่ "ซื้อเลย" โดยไม่มีเหตุผล หรือพูดเหมือนคำแนะนำการลงทุน',
      preview: <span className="text-small font-bold">NVDA ซื้อเลย!</span>,
    },
  ],
  a11y: [
    'บอกให้ชัดว่าเป็นข้อความจาก AI: ป้าย "สรุปโดย AI" (แบบมี footer อ่านด้วย sr-only)',
    'มีลิงก์ไปหน้าเหตุผลเต็มและข้อความ "ไม่ใช่คำแนะนำการลงทุน"',
    'ทั้งการ์ดเป็นลิงก์เดียว ไม่มีปุ่มหรือลิงก์ซ้อนข้างใน',
  ],
  props: [
    { name: 'ticker', type: 'string', defaultValue: '–', description: '' },
    {
      name: 'signal',
      type: "'ADD' | 'HOLD' | 'CAUTION'",
      defaultValue: '–',
      description: 'ป้ายจาก API',
    },
    { name: 'summary', type: 'string', defaultValue: '–', description: 'สรุปเหตุผล (บังคับ)' },
    { name: 'href', type: 'string', defaultValue: '–', description: 'หน้าเหตุผลเต็ม' },
    { name: 'change', type: 'number', defaultValue: '–', description: 'ใส่แล้วมี footer' },
  ],
  code: `<InsightCard ticker="NVDA" signal="ADD" href="/stocks/NVDA"\n  summary="${reason}" />`,
  related: ['Chip & Signal', 'Card'],
  prev: 'Chart',
  next: 'Tab bar',
};
