import { InsightCard } from '@/components/shared/InsightCard';
import { Card } from '@/components/ui/Card';
import type { ComponentDocData } from './types';

const reason = 'ราคายืนเหนือเส้นเฉลี่ย 50 วัน และ MACD เพิ่งตัดขึ้น';
const sample = (
  <InsightCard ticker="NVDA" signal="ADD" summary={reason} href="#" className="w-full max-w-60" />
);

// Hi-fi "Docs · Insight card", with the card itself drawn as on the Overview boards (J1 phone, Desktop).
export const insightCardDoc: ComponentDocData = {
  name: 'Insight card',
  summary: 'การ์ดสรุปจาก AI ต่อหุ้น 1 ตัว บอกสัญญาณ เหตุผลสั้นๆ และพาไปดูเหตุผลเต็ม ทุกการ์ดต้องมีเหตุผลเสมอ',
  hero: sample,
  anatomy: {
    preview: sample,
    parts: [
      { title: 'Ticker', detail: '16px ตัวหนา' },
      { title: 'สัญญาณ', detail: 'Signal chip' },
      { title: 'เหตุผล', detail: '14px primary-800 ไม่เกิน 3 บรรทัด' },
      { title: 'ป้าย AI', detail: 'หัวข้อ section "✦ AI Insights" · ในการ์ดเป็น sr-only' },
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
      title: 'ในการ์ด + footer',
      caption: 'inCard: พื้นเทา ไม่มีขอบ · price + change: ราคา เปลี่ยนแปลง และดูเหตุผล (Desktop)',
      preview: (
        <Card className="w-full">
          <InsightCard
            ticker="TSLA"
            signal="CAUTION"
            summary={reason}
            href="#"
            price={251.1}
            change={-2.14}
            inCard
          />
        </Card>
      ),
    },
  ],
  spec: [
    { property: 'Container', value: 'การ์ด · padding 16 · มุม 16', classes: 'Card · p-4' },
    {
      property: 'ในการ์ด',
      value: 'พื้น gray-50 · มุม 12 · ไม่มีขอบ',
      classes: 'inCard · bg-gray-50 rounded-lg',
    },
    {
      property: 'เหตุผล',
      value: '3 บรรทัด ตัดด้วย …',
      classes: 'line-clamp-3 text-small text-primary-800',
    },
    { property: 'Footer', value: 'ราคา + เปลี่ยนแปลง + ดูเหตุผล', classes: 'PriceChange · border-t' },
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
    'บอกให้ชัดว่าเป็นข้อความจาก AI: หัวข้อ "AI Insights" บนจอ และ "สรุปโดย AI" แบบ sr-only ในการ์ด',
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
    { name: 'price', type: 'number', defaultValue: '–', description: 'ราคาใน footer' },
    { name: 'inCard', type: 'boolean', defaultValue: 'false', description: 'อยู่ในการ์ดอื่น: พื้นเทา' },
  ],
  code: `<InsightCard ticker="NVDA" signal="ADD" href="/stocks/NVDA"\n  summary="${reason}" />`,
  related: ['Chip & Signal', 'Card'],
  prev: 'Chart',
  next: 'Tab bar',
};
