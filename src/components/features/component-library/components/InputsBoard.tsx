import { Checkbox } from '@/components/ui/Checkbox';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { Segmented } from '@/components/ui/Segmented';
import { SelectField } from '@/components/ui/SelectField';
import { Switch } from '@/components/ui/Switch';
import { TextField } from '@/components/ui/TextField';
import { FOCUSED } from '../docs/textFieldExamples';
import { SearchFieldDemo } from './demos/SearchFieldDemo';
import { DocGroup } from './Doc';

const DCA_DAYS = [
  { value: '1', label: 'ทุกวันที่ 1' },
  { value: '15', label: 'ทุกวันที่ 15' },
];
const PERIODS = [
  { value: 'day', label: 'รายวัน' },
  { value: 'month', label: 'รายเดือน' },
  { value: 'off', label: 'ปิดใช้งาน', disabled: true },
];
const STACK = 'flex-col items-stretch gap-0';

/** Hi-fi "Inputs & Selection · Text field": every state, then the fields that look the same. */
export function FieldStates() {
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
        <TextField label="Default" placeholder="0.00" helper="ใส่ทศนิยมได้" />
        <TextField label="Focus" defaultValue="540.6" helper="ราคาต่อหุ้น" className={FOCUSED} />
        <TextField label="Filled" defaultValue="540.60" suffix="USD" />
        <TextField label="Error" defaultValue="-5" error="ต้องมากกว่า 0" />
        <TextField label="Disabled" defaultValue="VOO" disabled />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div>
          <p className="mb-1 text-small font-bold" aria-hidden>
            Search
          </p>
          <SearchFieldDemo />
        </div>
        <SelectField label="Select" options={DCA_DAYS} defaultValue="15" />
        <TextField label="Date" type="date" defaultValue="2026-12-05" />
      </div>
    </>
  );
}

/** Hi-fi "Inputs & Selection · Selection". */
export function SelectionControls() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1.7fr]">
      <DocGroup title="Checkbox" className={STACK}>
        <Checkbox label="ยังไม่เลือก" />
        <Checkbox label="เลือกแล้ว" defaultChecked />
        <Checkbox label="เลือกบางส่วน" checked="mixed" />
        <Checkbox label="ปิดใช้งาน" defaultChecked disabled />
      </DocGroup>
      <DocGroup title="Radio" className={STACK}>
        <RadioGroup legend="ดูสัญญาณแบบ" hideLegend options={PERIODS} defaultValue="month" />
      </DocGroup>
      <DocGroup title="Switch" className={STACK}>
        <Switch label="แจ้งเตือนควรขาย" />
        <Switch label="แจ้งเตือนเข้าเพิ่ม" defaultChecked />
        <Switch label="ปิดใช้งาน" defaultChecked disabled />
      </DocGroup>
      <DocGroup title="Segmented control" className="flex-col items-stretch gap-4">
        <Segmented label="ฝั่ง" options={['ซื้อ', 'ขาย']} />
        <Segmented
          label="ช่วงเวลากราฟ"
          options={['1H', '1D', '1M', '6M', '1Y', 'YTD']}
          defaultValue="1M"
        />
      </DocGroup>
    </div>
  );
}
