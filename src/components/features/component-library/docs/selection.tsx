import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { Switch } from '@/components/ui/Switch';
import { selectionProps, selectionSpec } from './selectionSpec';
import type { ComponentDocData } from './types';

const SIDES = [
  { value: 'buy', label: 'ซื้อ' },
  { value: 'sell', label: 'ขาย' },
];
const column = (children: ReactNode) => <div className="flex flex-col">{children}</div>;

// Content of Hi-fi "Docs · Checkbox · Radio · Switch".
export const selectionDoc: ComponentDocData = {
  name: 'Checkbox · Radio · Switch',
  summary: 'ตัวเลือกสำหรับเลือกหลายข้อ (Checkbox) เลือกข้อเดียว (Radio) และเปิดปิดค่าที่มีผลทันที (Switch)',
  hero: (
    <div className="flex flex-wrap gap-x-12">
      {column(
        <>
          <Checkbox label="RSI" defaultChecked />
          <Checkbox label="MACD" />
        </>,
      )}
      <RadioGroup legend="ฝั่ง" hideLegend options={SIDES} defaultValue="buy" />
      {column(
        <>
          <Switch label="แจ้งเตือนราคา" defaultChecked />
          <Switch label="สรุปรายสัปดาห์" />
        </>,
      )}
    </div>
  ),
  anatomy: {
    preview: column(
      <>
        <Checkbox label="RSI" defaultChecked />
        <Switch label="แจ้งเตือนราคา" defaultChecked />
      </>,
    ),
    parts: [
      { title: 'Control', detail: 'checkbox / radio 20px · switch 44×24' },
      { title: 'Label', detail: '16px · กดได้ทั้งแถว' },
      { title: 'แถว', detail: 'สูงอย่างน้อย 48 ห่าง label 12' },
    ],
  },
  variants: [
    {
      title: 'Checkbox',
      caption: 'เลือกหลายข้อ เช่น Indicator',
      preview: column(
        <>
          <Checkbox label="RSI" defaultChecked />
          <Checkbox label="ทั้งหมด" checked="mixed" />
          <Checkbox label="MACD" />
        </>,
      ),
    },
    {
      title: 'Radio',
      caption: 'เลือก 1 ข้อ เช่น ซื้อ / ขาย',
      preview: <RadioGroup legend="ฝั่ง" hideLegend options={SIDES} defaultValue="buy" />,
    },
    {
      title: 'Switch',
      caption: 'มีผลทันที ไม่ต้องกดบันทึก',
      preview: column(
        <>
          <Switch label="แจ้งเตือนราคา" defaultChecked />
          <Switch label="สรุปรายสัปดาห์" />
        </>,
      ),
    },
  ],
  states: [
    { title: 'ไม่เลือก', preview: <Checkbox label="MACD" /> },
    { title: 'เลือก', preview: <Checkbox label="RSI" defaultChecked /> },
    { title: 'บางส่วน', preview: <Checkbox label="ทั้งหมด" checked="mixed" /> },
    { title: 'Disabled', preview: <Checkbox label="Volume" disabled /> },
    { title: 'Switch · Disabled', preview: <Switch label="ข่าว" defaultChecked disabled /> },
  ],
  spec: selectionSpec,
  usage: [
    {
      good: true,
      text: 'ใช้ Switch กับค่าที่มีผลทันที เช่น เปิดแจ้งเตือน',
      preview: <Switch label="แจ้งเตือนราคา" defaultChecked />,
    },
    {
      good: false,
      text: 'ใช้ Switch ในฟอร์มที่ต้องกดบันทึก ให้ใช้ Checkbox แทน',
      preview: (
        <div className="flex flex-col items-center">
          <Switch label="ยอมรับเงื่อนไข" defaultChecked />
          <Button size="sm">บันทึก</Button>
        </div>
      ),
    },
  ],
  a11y: [
    'ใช้ Radix: checkbox มี role="checkbox" + aria-checked ("mixed" ตอนบางส่วน), switch มี role="switch"',
    'กลุ่ม radio อยู่ใน <fieldset> พร้อม <legend> (ซ่อนได้ด้วย hideLegend แต่ screen reader ยังอ่าน)',
    'กดได้ทั้งแถว รวม label',
    'สถานะไม่ได้บอกด้วยสีอย่างเดียว มีเครื่องหมายถูกหรือตำแหน่งปุ่ม',
  ],
  props: selectionProps,
  code: '<Checkbox label="RSI" checked={on} onChange={setOn} />\n<Switch label="แจ้งเตือนราคา" checked={alert} onChange={setAlert} />\n<RadioGroup legend="ฝั่ง" options={sides} value={side} onChange={setSide} />',
  related: ['Segmented control', 'Text field'],
  prev: 'Search & Select',
  next: 'Segmented control',
};
