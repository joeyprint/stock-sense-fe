import { SearchIcon } from 'lucide-react';
import { SelectField } from '@/components/ui/SelectField';
import { TextField } from '@/components/ui/TextField';
import { textFieldProps, textFieldSpec } from './textFieldSpec';
import { TILE, textFieldStates, textFieldUsage } from './textFieldExamples';
import type { ComponentDocData } from './types';

// Content of Hi-fi "Docs · Text field".
export const textFieldDoc: ComponentDocData = {
  name: 'Text field',
  summary: 'ช่องกรอกข้อความหรือตัวเลข ใช้ในฟอร์มบันทึกการซื้อขายและการตั้งค่า มี label อยู่ด้านบนเสมอ',
  hero: (
    <TextField
      label="จำนวนหุ้น"
      defaultValue="0.555"
      inputMode="decimal"
      suffix="หุ้น"
      helper="ใส่ทศนิยมได้ 3 ตำแหน่ง"
      className="w-full max-w-80"
    />
  ),
  anatomy: {
    preview: (
      <TextField
        label="ราคาต่อหุ้น"
        defaultValue="540.60"
        suffix="USD"
        helper="ราคาตอนซื้อ"
        className="w-full max-w-72"
      />
    ),
    parts: [
      { title: 'Label', detail: '14px ตัวหนา · อยู่เหนือช่องเสมอ' },
      { title: 'Container', detail: 'สูง 48 · มุม 12 · กรอบ 1px line' },
      { title: 'ค่า', detail: '16px ป้องกัน iOS ซูม' },
      { title: 'Suffix (ไม่บังคับ)', detail: 'หน่วย เช่น หุ้น / USD' },
      { title: 'Helper', detail: '12px · เปลี่ยนเป็นข้อความ error ได้' },
    ],
  },
  variants: [
    {
      title: 'Default',
      preview: <TextField label="ชื่อพอร์ต" placeholder="เช่น พอร์ตเกษียณ" className={TILE} />,
    },
    {
      title: 'Prefix icon',
      preview: (
        <TextField label="ค้นหา" placeholder="ค้นหาหุ้น" prefixIcon={<SearchIcon />} className={TILE} />
      ),
    },
    {
      title: 'Suffix',
      caption: 'หน่วย',
      preview: <TextField label="จำนวนเงิน" defaultValue="100" suffix="USD" className={TILE} />,
    },
    {
      title: 'Select',
      caption: 'SelectField · รายการหน้าตาเดียวกับ Search',
      preview: (
        <SelectField
          label="ประเภท"
          defaultValue="buy"
          options={[
            { value: 'buy', label: 'ซื้อ' },
            { value: 'sell', label: 'ขาย' },
          ]}
          className={TILE}
        />
      ),
    },
    {
      title: 'Date',
      caption: 'type="date" เปิดปฏิทินของระบบ',
      preview: <TextField label="วันที่ซื้อ" type="date" defaultValue="2026-12-12" className={TILE} />,
    },
  ],
  states: textFieldStates,
  spec: textFieldSpec,
  usage: textFieldUsage,
  a11y: [
    'label ผูกกับช่องด้วย htmlFor ให้เองเสมอ',
    'Error ใส่ aria-invalid="true" และ aria-describedby ชี้ไปที่ข้อความ helper / error',
    'ช่องตัวเลขใช้ inputMode="decimal" ให้มือถือเปิดแป้นตัวเลข',
    'Error มีไอคอนคู่กับสี ไม่ใช้สีอย่างเดียว',
  ],
  props: textFieldProps,
  code: '<TextField label="จำนวนหุ้น" inputMode="decimal" suffix="หุ้น"\n  helper="ใส่ทศนิยมได้ 3 ตำแหน่ง" error={error} />\n\n// ในฟอร์ม react-hook-form\n<FormTextField name="shares" label="จำนวนหุ้น" rules={{ required: \'กรอกจำนวนหุ้น\' }} />',
  related: ['Search & Select', 'Checkbox · Radio · Switch'],
  prev: 'Icon button & FAB',
  next: 'Search & Select',
};
