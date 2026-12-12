import { Segmented } from '@/components/ui/Segmented';
import type { ComponentDocData } from './types';

const RANGES = ['1D', '1W', '1M', '1Y', 'ALL'];

// Content of Hi-fi "Docs · Segmented control". Hi-fi has no States section for it.
export const segmentedDoc: ComponentDocData = {
  name: 'Segmented control',
  summary: 'สลับมุมมองหรือช่วงเวลาภายในหน้าเดียว เช่น ช่วงเวลาของกราฟ หรือสลับระหว่างมุมมองพอร์ต',
  hero: (
    <Segmented label="ช่วงเวลากราฟ" options={RANGES} defaultValue="1M" className="w-full max-w-96" />
  ),
  anatomy: {
    preview: (
      <Segmented
        label="ช่วงเวลากราฟ"
        options={['1D', '1W', '1M', '1Y']}
        defaultValue="1M"
        className="w-full max-w-72"
      />
    ),
    parts: [
      { title: 'Track', detail: 'bg primary-100 · padding 4 · มุม 12' },
      { title: 'Segment', detail: 'สูง 40 · กว้างเท่ากันทุกช่อง' },
      { title: 'Segment ที่เลือก', detail: 'bg ขาว · เงาบาง · ตัวหนังสือ primary-900' },
    ],
  },
  variants: [
    {
      title: '2 ตัวเลือก',
      caption: 'สลับมุมมอง',
      preview: <Segmented label="มุมมอง" options={['มูลค่า', 'กำไร']} className="w-full" />,
    },
    {
      title: '4–5 ตัวเลือก',
      caption: 'ช่วงเวลากราฟ',
      preview: <Segmented label="ช่วงเวลากราฟ" options={RANGES} className="w-full" />,
    },
    {
      title: 'ในหัวการ์ด',
      caption: 'size="sm" สูง 32',
      preview: <Segmented label="ฝั่ง" options={['ซื้อ', 'ขาย']} size="sm" />,
    },
  ],
  states: [
    {
      title: 'เลือกแล้ว',
      caption: 'ต่างกันทั้งพื้นหลังและเงา',
      preview: <Segmented label="ช่วง" options={['1D', '1W']} defaultValue="1W" />,
    },
    {
      title: 'กดซ้ำ',
      caption: 'ยังเลือกตัวเดิม ไม่ว่าง',
      preview: <Segmented label="ช่วง" options={['1D', '1W']} />,
    },
  ],
  spec: [
    {
      property: 'Track',
      value: 'padding 4 · มุม 12 · primary-100',
      classes: 'p-1 rounded-lg bg-primary-100',
    },
    {
      property: 'Segment',
      value: 'สูง 40 (sm 32) · มุม 8 · 14px ตัวหนา',
      classes: 'h-10 · h-8 rounded-md text-small font-bold',
    },
    { property: 'ที่เลือก', value: 'bg ขาว · เงา 0 1 2', classes: 'bg-white shadow-raised' },
    { property: 'ไม่ได้เลือก', value: 'primary-700', classes: 'text-primary-700' },
    { property: 'จำนวน', value: '2–5 ตัวเลือก', classes: 'grid-flow-col auto-cols-fr' },
  ],
  usage: [
    {
      good: true,
      text: 'ใช้กับตัวเลือกสั้นๆ 2–5 ข้อที่สลับมุมมองในหน้าเดียวกัน',
      preview: <Segmented label="ช่วง" options={['1D', '1W', '1M', '1Y']} defaultValue="1W" />,
    },
    {
      good: false,
      text: 'ใช้แทนเมนูไปหน้าอื่น หรือใส่ข้อความยาวจนตัด',
      preview: (
        <Segmented
          label="เมนู"
          options={['ภาพรวมพอร์ต', 'ประวัติการซื้อขาย', 'ตั้งค่า']}
          className="max-w-64"
        />
      ),
    },
  ],
  a11y: [
    'ใช้ Radix ToggleGroup: role="group" พร้อมชื่อจาก label และปุ่มแต่ละอันบอกสถานะที่เลือก',
    'เลื่อนด้วยลูกศรซ้ายขวาได้',
    'ส่วนที่เลือกต่างกันทั้งพื้นหลังและเงา ไม่ใช่สีอย่างเดียว',
  ],
  props: [
    { name: 'options', type: 'string[]', defaultValue: '–', description: '2–5 ตัวเลือก' },
    {
      name: 'label',
      type: 'string',
      defaultValue: '–',
      description: 'ชื่อกลุ่มสำหรับ screen reader (บังคับ)',
    },
    { name: 'value / defaultValue', type: 'string', defaultValue: 'ตัวแรก', description: 'ตัวที่เลือก' },
    { name: 'onChange', type: '(value) => void', defaultValue: '–', description: 'เลือกตัวใหม่' },
    { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'สูง 32 / 40' },
  ],
  code: '<Segmented label="ช่วงเวลากราฟ" options={["1D", "1W", "1M", "1Y", "ALL"]}\n  value={range} onChange={setRange} />',
  related: ['Chart', 'Button'],
  prev: 'Checkbox · Radio · Switch',
  next: 'Alert',
};
