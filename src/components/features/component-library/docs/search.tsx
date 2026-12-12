import { SearchIcon, XIcon } from 'lucide-react';
import { FIELD_FRAME } from '@/components/ui/Field';
import { SelectField } from '@/components/ui/SelectField';
import { AutocompletePanel } from '@/components/ui/AutocompletePanel';
import { TextField } from '@/components/ui/TextField';
import { AutocompleteDemo } from '../components/demos/AutocompleteDemo';
import { SearchFieldDemo } from '../components/demos/SearchFieldDemo';
import { searchProps, searchSpec } from './searchSpec';
import { rResults, panel, searchStates, searchUsage } from './searchExamples';
import type { ComponentDocData } from './types';

// Content of Hi-fi "Docs · Search & Select".
export const searchDoc: ComponentDocData = {
  name: 'Search & Select',
  summary:
    'Autocomplete: ช่องค้นหาที่มีรายการแนะนำ ใช้กับรายการอะไรก็ได้ รายการขึ้นใต้ช่องทันทีที่พิมพ์ ไม่มีป๊อปอัป รวมถึง select และช่องเลือกวันที่ใช้ในฟอร์ม · ค้นหาหุ้นใช้ StockSearch (components/shared) ที่สร้างบนตัวนี้',
  hero: <AutocompleteDemo />,
  anatomy: {
    preview: (
      <div className="w-full max-w-80 space-y-1" aria-hidden>
        <div className={`${FIELD_FRAME} border-primary-500 inset-ring inset-ring-primary-500`}>
          <SearchIcon />
          <span className="flex-1 text-body text-foreground">R</span>
          <XIcon className="size-4" />
        </div>
        <AutocompletePanel {...panel} query="R" status="success" results={rResults} recent={[]} />
      </div>
    ),
    parts: [
      { title: 'ช่องค้นหา', detail: 'สูง 48 · ไอคอน search 18 · ปุ่มล้าง ×' },
      { title: 'รายการแนะนำ', detail: 'ขึ้นใต้ช่อง ห่าง 4 · เงา 12 28' },
      { title: 'แถวผลลัพธ์', detail: 'สูง 48 · ตัวที่ตรงคำค้นเป็นตัวหนา' },
      { title: 'แถวที่เลือก', detail: 'bg primary-50 · เลือกด้วย ↑↓' },
    ],
  },
  variants: [
    {
      title: 'Search',
      caption: 'Autocomplete · รายการขึ้นใต้ช่อง (ค้นหาหุ้นบนมือถือใช้หน้า /search)',
      preview: <AutocompleteDemo />,
    },
    {
      title: 'Search field',
      caption: 'SearchField · ช่องพิมพ์อย่างเดียว ผลขึ้นในหน้าเอง เช่น /search',
      preview: <SearchFieldDemo />,
    },
    {
      title: 'Select',
      caption: 'SelectField · ไม่เกิน 7 ข้อ · รายการหน้าตาเดียวกับ Search',
      preview: (
        <SelectField
          label="ประเภท"
          defaultValue="buy"
          options={[
            { value: 'buy', label: 'ซื้อ' },
            { value: 'sell', label: 'ขาย' },
          ]}
          className="w-full"
        />
      ),
    },
    {
      title: 'Date',
      caption: 'เปิดปฏิทินของระบบ',
      preview: <TextField label="วันที่ซื้อ" type="date" defaultValue="2026-12-12" className="w-full" />,
    },
  ],
  states: searchStates,
  spec: searchSpec,
  usage: searchUsage,
  a11y: [
    'ใช้ pattern combobox: role="combobox", aria-expanded, aria-activedescendant และ role="listbox"',
    '↑↓ เลือก · Enter เปิด · Esc ปิดรายการและคืนโฟกัสให้ช่อง',
    'ประกาศจำนวนผลลัพธ์ด้วย aria-live="polite"',
  ],
  props: searchProps,
  code:
    '<Autocomplete label="ค้นหา Indicator" value={query} onValueChange={setQuery}\n' +
    '  results={options} status={status} recent={recent} onSelect={pick} />\n\n' +
    '// ช่องพิมพ์อย่างเดียว ไม่มีรายการแนะนำ (Autocomplete ใช้ตัวนี้ข้างใน)\n' +
    '<SearchField label="ค้นหาหุ้น" value={query} onValueChange={setQuery} hint={<kbd>/</kbd>} />\n\n' +
    '// ค้นหาหุ้น (components/shared) สร้างบน Autocomplete\n' +
    '<StockSearch value={query} onValueChange={setQuery} results={data ?? []}\n' +
    '  status={status} onSelect={(stock) => router.push(`/stocks/${stock.symbol}`)} />',
  related: ['Text field', 'Nav rail & Top nav'],
  prev: 'Text field',
  next: 'Checkbox · Radio · Switch',
};
