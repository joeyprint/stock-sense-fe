import { WatchRowDemo } from '../components/demos/WatchRowDemo';
import { listRowProps, listRowSpec } from './listRowSpec';
import { watchlistRow } from './skeleton';
import type { ComponentDocData } from './types';

export const watchList = <WatchRowDemo tickers={['AAPL', 'GOOGL']} />;

// Content of Hi-fi "Docs · List row".
export const listRowDoc: ComponentDocData = {
  name: 'List row',
  summary:
    'แถวหุ้นใน Watchlist บอกชื่อ กราฟย่อ ราคา การเปลี่ยนแปลง และสัญญาณ เมื่อกล่องกว้างตั้งแต่ 512px (tablet, desktop) แถวเดียวกันกางเป็นคอลัมน์',
  hero: watchList,
  anatomy: {
    preview: <WatchRowDemo tickers={['AAPL']} />,
    parts: [
      { title: 'Ticker + ชื่อ', detail: '14px ตัวหนา / 12px' },
      {
        title: 'กราฟย่อ',
        detail:
          'วันนี้ 09:30–16:00 นิวยอร์ก ทุก 5 นาที · ระหว่างวันเส้นงอกจากซ้าย · ตลาดปิดแสดงวันล่าสุด · สีตามทิศ (Sparkline)',
      },
      { title: 'ราคา + เปลี่ยนแปลง', detail: 'ชิดขวา · tabular' },
      { title: 'สัญญาณ', detail: 'Signal chip' },
      { title: 'ทั้งแถว', detail: 'แตะเปิด Stock Details · สูง 64' },
    ],
  },
  variants: [
    { title: 'Default', preview: <WatchRowDemo tickers={['MSFT']} /> },
    {
      title: 'Inactive',
      caption: 'เทา + ป้าย + ถังขยะ (ลองกด)',
      preview: <WatchRowDemo tickers={['WBA']} />,
    },
    { title: 'Loading', caption: 'Skeleton', preview: watchlistRow },
  ],
  states: [
    { title: 'Default', preview: <WatchRowDemo tickers={['AMD']} /> },
    {
      title: 'Pressed',
      caption: 'bg primary-50',
      preview: <WatchRowDemo tickers={['AMD']} pressed />,
    },
  ],
  spec: listRowSpec,
  usage: [
    {
      good: true,
      text: 'หุ้น inactive ให้เป็นสีเทาพร้อมป้ายและปุ่มลบ',
      preview: <WatchRowDemo tickers={['WBA']} />,
    },
    {
      good: false,
      text: 'ใช้สีแดงกับหุ้นที่หยุดซื้อขาย เพราะผู้ใช้จะเข้าใจว่าราคาลง',
      preview: (
        <p className="w-full max-w-sm rounded-xl border border-error-200 bg-error-50 px-4 py-3 text-small font-bold text-error-700">
          WBA หยุดซื้อขาย
        </p>
      ),
    },
  ],
  a11y: [
    'ทั้งแถวเป็นลิงก์เดียว ปุ่มถังขยะแยกเป็นปุ่มของตัวเอง',
    'แถว inactive ไม่ใช่ลิงก์ไป Stock Details แต่เป็นปุ่มเปิดรายละเอียดแทน',
    'อ่านออกเสียงเป็น "Apple 231.80 ดอลลาร์ ขึ้น 0.42% สัญญาณ ถือ" (aria-label ของลิงก์)',
  ],
  props: listRowProps,
  code: '<WatchRow ticker="WBA" name="Walgreens" price={11.45} change={0}\n  status="inactive" onOpen={openSheet} onRemove={() => remove("WBA")} />',
  related: ['Chip & Signal', 'Price change', 'Toast'],
  prev: 'Price change',
  next: 'Chart',
};
