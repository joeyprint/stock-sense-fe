import type { ComponentDocData } from './types';

// Spec and props of Hi-fi "Docs · Chart" (split out to keep files short).
export const chartSpec: ComponentDocData['spec'] = [
  {
    property: 'สีขึ้น / ลง',
    value: 'chart-up / chart-dn',
    classes: '--color-chart-up · --color-chart-dn',
  },
  { property: 'ความสูง', value: 'มือถือ 220 · desktop 300', classes: 'h-55 lg:h-75' },
  { property: 'เส้น', value: '2px', classes: 'lineWidth: 2' },
  {
    property: 'เวลาบนแกน',
    value: 'ช่วงรายวันแสดงวันที่ · 1H / 1D แสดงเวลา',
    classes: 'timeScale.timeVisible',
  },
  { property: 'Library', value: 'Lightweight Charts v5', classes: 'lightweight-charts@5.4.0' },
];

export const chartProps: ComponentDocData['props'] = [
  {
    name: 'bars',
    type: 'ChartBar[]',
    defaultValue: '–',
    description: 'bars จาก API (time เป็นวินาที เก่าไปใหม่) · ว่างแสดง "ไม่มีการซื้อขายในช่วงนี้"',
  },
  { name: 'type', type: "'line' | 'candle'", defaultValue: "'line'", description: '' },
  {
    name: 'summary',
    type: 'string',
    defaultValue: '–',
    description: 'ข้อความสรุปสำหรับ screen reader',
  },
  { name: 'className', type: 'string', defaultValue: '–', description: 'เปลี่ยนความสูงได้' },
];
