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
    value: 'ช่วงรายวันแสดงวันที่ตลาด · 1H / 1D แสดงเวลาไทย',
    classes: 'timeScale.timeVisible',
  },
  { property: 'Volume', value: 'ล่าง 20% ของกราฟ', classes: 'success-300 / error-300' },
  { property: 'พื้นนอกเวลาตลาด', value: 'เต็มความสูง', classes: 'gray-100' },
  {
    property: 'ซูม',
    value: 'นิ้ว · trackpad · คลิกกราฟแล้วหมุนล้อ (มีกรอบ) · Ctrl/⌘ + ล้อ · เห็นอย่างน้อย 10 แท่ง',
    classes: 'chartView.ts',
  },
  {
    property: 'เลื่อน / กลับมาทั้งช่วง',
    value: 'ลากซ้ายขวา · ดับเบิลคลิก',
    classes: 'handleScroll · subscribeDblClick',
  },
  {
    property: 'เส้นทับราคา',
    value: 'อยู่เหนือแท่ง · แถบระบายอยู่ใต้แท่ง · ค่า null ไม่วาด',
    classes: 'chartOverlays.ts',
  },
  {
    property: 'แผงใต้กราฟ',
    value: 'แผงละ ¼ ของกราฟราคา · เส้นระดับประ gray-500 · ซูมพร้อมกราฟ · ลากเส้นแบ่งไม่ได้',
    classes: 'pane · setStretchFactor(3)',
  },
  { property: 'Library', value: 'Lightweight Charts v5', classes: 'lightweight-charts@5.4.0' },
];

export const chartProps: ComponentDocData['props'] = [
  {
    name: 'bars',
    type: 'ChartBar[]',
    defaultValue: '–',
    description:
      'bars จาก API (time เป็นวินาที เก่าไปใหม่) · ว่างแสดง "ไม่มีการซื้อขายในช่วงนี้" · เปลี่ยนหุ้นหรือช่วงให้ใส่ key ใหม่',
  },
  { name: 'type', type: "'line' | 'candle'", defaultValue: "'line'", description: '' },
  {
    name: 'showVolume',
    type: 'boolean',
    defaultValue: 'false',
    description: 'แท่ง volume ด้านล่าง · bars ต้องมี volume',
  },
  {
    name: 'showLastPrice',
    type: 'boolean',
    defaultValue: 'false',
    description: 'ป้ายราคาปิดของแท่งล่าสุดที่เห็นในจอ บนแกนราคา',
  },
  {
    name: 'showControls',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'ปุ่มซูมออก ซูมเข้า รีเซ็ต ใต้กราฟ พร้อมคำแนะนำวิธีซูมตามอุปกรณ์ (J8) · กินความสูง 48 px · จอเตี้ยเป็นแถวตั้งทางซ้าย',
  },
  {
    name: 'overlays',
    type: '{ key, points, color, width, dashed?, onVolume? }[]',
    defaultValue: '[]',
    description:
      'เส้นทับราคา เช่น เส้นค่าเฉลี่ย · color เป็นชื่อ token · onVolume วางบนสเกลของ volume · เปลี่ยนได้โดยไม่วาดกราฟใหม่',
  },
  {
    name: 'bands',
    type: '{ key, upper, lower, color, opacity }[]',
    defaultValue: '[]',
    description: 'แถบระบายระหว่างสองเส้น อยู่ใต้แท่ง เช่น Bollinger',
  },
  {
    name: 'panels',
    type: '{ key, lines, scale?, levels?, levelColor?, band? }[]',
    defaultValue: '[]',
    description:
      'แผงใต้กราฟ เช่น RSI, MACD · line ที่มี histogram วาดเป็นแท่งสีตามเครื่องหมาย · กราฟควรสูงขึ้นตามจำนวนแผง · panelTitles ชื่อและค่าที่มุมซ้ายบนของแผง เปลี่ยนตามแท่งที่ชี้ได้โดยไม่วาดกราฟใหม่',
  },
  {
    name: 'controlsHint',
    type: 'ReactNode',
    defaultValue: 'วิธีซูม',
    description: 'ข้อความท้ายแถวปุ่ม แทนวิธีซูม เช่น "หมุนจอเพื่อดูกว้างขึ้น" ตอนเต็มจอ · null = ไม่มี',
  },
  {
    name: 'onExpand',
    type: '() => void',
    defaultValue: '–',
    description: 'เพิ่มปุ่มดูเต็มจอในแถวปุ่มซูม (เห็นเมื่อจอแคบกว่า 1024 px) · เปิด Sheet variant="full"',
  },
  {
    name: 'isShaded',
    type: '(time: number) => boolean',
    defaultValue: '–',
    description: 'พื้นเทาหลังแท่งที่ตอบ true เช่น isOutsideRegularHours · ประกาศนอก component',
  },
  {
    name: 'onPointBar',
    type: '(bar: ChartBar | null) => void',
    defaultValue: '–',
    description: 'แท่งที่เมาส์ชี้หรือนิ้วแตะค้าง · ส่ง state setter หรือฟังก์ชันที่ไม่เปลี่ยนทุก render',
  },
  {
    name: 'summary',
    type: 'string',
    defaultValue: '–',
    description: 'ข้อความสรุปสำหรับ screen reader',
  },
  { name: 'className', type: 'string', defaultValue: '–', description: 'เปลี่ยนความสูงได้' },
];
