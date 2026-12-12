import { AutocompletePanel } from '@/components/ui/AutocompletePanel';
import { SAMPLE_INDICATORS } from '../components/demos/sampleOptions';
import type { ComponentDocData } from './types';

// Static panel props for previews that show one state of the dropdown.
export const panel = { listboxId: 'doc-search', activeIndex: 0 };
export const rResults = SAMPLE_INDICATORS.slice(0, 3);

// States and do/don't examples (split out to keep files short).
export const searchStates: ComponentDocData['states'] = [
  {
    title: 'ว่าง',
    caption: 'แสดงล่าสุด',
    preview: (
      <AutocompletePanel
        {...panel}
        query=""
        status="idle"
        results={[]}
        recent={['RSI', 'MACD', 'EMA']}
        className="w-full"
      />
    ),
  },
  {
    title: 'กำลังพิมพ์',
    caption: 'รอ 250ms ค่อยค้น',
    preview: (
      <AutocompletePanel
        {...panel}
        query="R"
        status="loading"
        results={[]}
        recent={[]}
        className="w-full"
      />
    ),
  },
  {
    title: 'ไม่พบ',
    caption: 'แนะนำคำอื่น',
    preview: (
      <AutocompletePanel
        {...panel}
        query="XYZ"
        status="success"
        results={[]}
        recent={[]}
        className="w-full"
      />
    ),
  },
  {
    title: 'Error',
    caption: 'เน็ตล่ม / server ล่ม',
    preview: (
      <AutocompletePanel
        {...panel}
        query="R"
        status="error"
        results={[]}
        recent={[]}
        className="w-full"
      />
    ),
  },
];

export const searchUsage: ComponentDocData['usage'] = [
  {
    good: true,
    text: 'ให้รายการขึ้นใต้ช่องทันทีที่พิมพ์ และทำตัวที่ตรงคำค้นเป็นตัวหนา',
    preview: (
      <AutocompletePanel
        {...panel}
        query="R"
        status="success"
        results={rResults}
        recent={[]}
        className="w-full max-w-72"
      />
    ),
  },
  {
    good: false,
    text: 'เปิดป๊อปอัปพร้อมช่องค้นหาซ้ำอีกช่อง ผู้ใช้ต้องโฟกัสใหม่',
    preview: (
      <div className="grid h-24 w-full max-w-60 place-items-center rounded-lg bg-gray-400">
        <span className="h-8 w-40 rounded-md border-2 border-primary-500 bg-white" />
      </div>
    ),
  },
];
