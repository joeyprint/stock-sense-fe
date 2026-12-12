import { Trash2Icon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { ComponentDocData } from './types';

// States and do/don't examples of Hi-fi "Docs · Button" (split out to keep files short).
export const buttonStates: ComponentDocData['states'] = [
  { title: 'Default', preview: <Button>บันทึก</Button> },
  {
    title: 'Hover',
    caption: 'bg 400',
    preview: <Button className="bg-primary-400">บันทึก</Button>,
  },
  {
    title: 'Focus',
    caption: 'วง 2px primary-700',
    preview: <Button className="outline-2 outline-offset-2 outline-primary-700">บันทึก</Button>,
  },
  { title: 'Disabled', caption: 'gray-100 / gray-500', preview: <Button disabled>บันทึก</Button> },
  { title: 'Loading', caption: 'ล็อกปุ่ม + spinner', preview: <Button loading>กำลังบันทึก</Button> },
];

export const buttonUsage: ComponentDocData['usage'] = [
  {
    good: true,
    text: 'ใช้ปุ่ม Contained ปุ่มเดียวต่อหน้าจอ แล้วให้ปุ่มอื่นเป็น Outlined หรือ Text',
    preview: (
      <>
        <Button>บันทึก</Button>
        <Button variant="outlined">ยกเลิก</Button>
      </>
    ),
  },
  {
    good: false,
    text: 'วางปุ่ม Contained หลายปุ่มติดกัน ผู้ใช้จะไม่รู้ว่าปุ่มไหนสำคัญ',
    preview: (
      <>
        <Button>บันทึก</Button>
        <Button color="success">ยืนยัน</Button>
        <Button color="error">ลบ</Button>
      </>
    ),
  },
  {
    good: true,
    text: 'ใช้สี Error กับการกระทำที่ลบข้อมูล และเขียนคำกริยาให้ชัดเจน',
    preview: (
      <Button variant="outlined" color="error" icon={<Trash2Icon />}>
        ลบออกจาก Watchlist
      </Button>
    ),
  },
  {
    good: false,
    text: 'ใช้สีเขียว/แดงตกแต่งปุ่มทั่วไป เพราะสองสีนี้สงวนไว้สำหรับราคาขึ้นลง',
    preview: (
      <>
        <Button color="success">ดูกราฟ</Button>
        <Button color="error">ตั้งค่า</Button>
      </>
    ),
  },
];
