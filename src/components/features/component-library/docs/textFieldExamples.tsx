import { TextField } from '@/components/ui/TextField';
import type { ComponentDocData } from './types';

// Freeze the focus look for the States tile (the frame is the field's only direct <div>).
export const FOCUSED =
  '[&>div]:border-primary-500 [&>div]:ring-4 [&>div]:ring-primary-100 [&>div]:inset-ring [&>div]:inset-ring-primary-500';
export const TILE = 'w-full';

// States and do/don't examples (split out to keep files short).
export const textFieldStates: ComponentDocData['states'] = [
  { title: 'Default', preview: <TextField label="จำนวนหุ้น" placeholder="0" className={TILE} /> },
  {
    title: 'Focus',
    caption: 'กรอบ 2px + วงแสง',
    preview: <TextField label="จำนวนหุ้น" defaultValue="0.5" className={`${TILE} ${FOCUSED}`} />,
  },
  {
    title: 'Filled',
    preview: <TextField label="จำนวนหุ้น" defaultValue="0.555" className={TILE} />,
  },
  {
    title: 'Error',
    caption: 'บอกวิธีแก้',
    preview: <TextField label="จำนวนหุ้น" defaultValue="-2" error="ต้องมากกว่า 0" className={TILE} />,
  },
  {
    title: 'Disabled',
    preview: <TextField label="สกุลเงิน" defaultValue="USD" disabled className={TILE} />,
  },
];

export const textFieldUsage: ComponentDocData['usage'] = [
  {
    good: true,
    text: 'เขียน label ไว้เหนือช่อง และบอกรูปแบบที่ต้องการใน helper',
    preview: (
      <TextField
        label="วันที่ซื้อ"
        placeholder="วว/ดด/ปปปป"
        helper="ใช้ปี ค.ศ."
        className="w-full max-w-60"
      />
    ),
  },
  {
    good: false,
    text: 'ใช้ placeholder แทน label เพราะจะหายไปตอนพิมพ์',
    preview: (
      <input
        aria-label="วันที่ซื้อ"
        placeholder="วันที่ซื้อ"
        className="h-12 w-full max-w-60 rounded-lg border border-gray-200 bg-white px-3 text-body"
      />
    ),
  },
  {
    good: true,
    text: 'ข้อความ error บอกวิธีแก้',
    preview: (
      <TextField
        label="จำนวนหุ้น"
        defaultValue="-2"
        error="ต้องมากกว่า 0"
        className="w-full max-w-60"
      />
    ),
  },
  {
    good: false,
    text: 'เขียน error กว้างๆ ที่ไม่บอกว่าต้องแก้อะไร',
    preview: (
      <TextField
        label="จำนวนหุ้น"
        defaultValue="-2"
        error="ข้อมูลไม่ถูกต้อง"
        className="w-full max-w-60"
      />
    ),
  },
];
