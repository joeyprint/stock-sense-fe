import { PlusIcon, SlidersHorizontalIcon, SparklesIcon } from 'lucide-react';
import { BUTTON_COLORS, Button } from '@/components/ui/Button';
import { buttonStates, buttonUsage } from './buttonExamples';
import { buttonProps, buttonSpec } from './buttonSpec';
import type { ComponentDocData } from './types';

const colorRow = (variant: 'contained' | 'outlined' | 'text') =>
  BUTTON_COLORS.map((color) => (
    <Button key={color} variant={variant} color={color} size="sm" className="capitalize">
      {color}
    </Button>
  ));

// Content of Hi-fi "Docs · Button".
export const buttonDoc: ComponentDocData = {
  name: 'Button',
  summary:
    'ปุ่มสำหรับการกระทำ มี 3 ระดับความสำคัญ: Contained สำหรับการกระทำหลัก Outlined สำหรับการกระทำรอง และ Text สำหรับลิงก์หรือยกเลิก',
  hero: (
    <>
      <Button size="lg">บันทึกการซื้อ</Button>
      <Button size="lg" variant="outlined">
        ยกเลิก
      </Button>
      <Button size="lg" variant="text">
        ดูทั้งหมด
      </Button>
    </>
  ),
  anatomy: {
    preview: (
      <Button size="lg" icon={<PlusIcon />}>
        เพิ่มหุ้น
      </Button>
    ),
    parts: [
      { title: 'Container', detail: 'สูง 32 / 40 / 48 · มุม 12 · bg {color}-500' },
      { title: 'Icon (ไม่บังคับ)', detail: '18px (L ใช้ 20px) · อยู่หน้าข้อความ ห่าง 8' },
      { title: 'Label', detail: '14px ตัวหนา (L ใช้ 16px) · {color}-900' },
      { title: 'พื้นที่กด', detail: 'อย่างน้อย 48×48 รวมระยะรอบปุ่ม' },
    ],
  },
  variants: [
    { title: 'Contained', caption: 'การกระทำหลัก 1 ปุ่มต่อหน้า', preview: colorRow('contained') },
    { title: 'Outlined', caption: 'การกระทำรอง วางคู่กับ Contained', preview: colorRow('outlined') },
    { title: 'Text', caption: 'ลิงก์ในการ์ด ยกเลิก ดูทั้งหมด', preview: colorRow('text') },
    {
      title: 'Size S · 32',
      caption: 'ในตาราง ใน chip bar',
      preview: <Button size="sm">บันทึก</Button>,
    },
    { title: 'Size M · 40', caption: 'ค่าเริ่มต้น', preview: <Button>บันทึก</Button> },
    {
      title: 'Size L · 48',
      caption: 'ปุ่มหลักบนมือถือ ปุ่มในฟอร์ม',
      preview: <Button size="lg">บันทึก</Button>,
    },
    {
      title: 'มีไอคอน',
      preview: (
        <>
          <Button icon={<PlusIcon />}>เพิ่มหุ้น</Button>
          <Button variant="outlined" icon={<SlidersHorizontalIcon />}>
            Indicator
          </Button>
        </>
      ),
    },
    {
      title: 'เต็มความกว้าง',
      caption: 'ปุ่มยืนยันในฟอร์มมือถือ',
      preview: (
        <Button size="lg" fullWidth>
          บันทึก
        </Button>
      ),
    },
    {
      title: 'ปุ่ม AI',
      caption: 'ใช้สี Secondary',
      preview: (
        <Button color="secondary" icon={<SparklesIcon />}>
          ถาม AI
        </Button>
      ),
    },
  ],
  states: buttonStates,
  spec: buttonSpec,
  usage: buttonUsage,
  a11y: [
    <>ใช้ &lt;button&gt; จริง ถ้าพาไปหน้าอื่นใช้ &lt;a&gt; (ครอบ Link ด้วย asChild)</>,
    'Label ต้องบอกการกระทำ เช่น "บันทึกการซื้อ" ไม่ใช่ "ตกลง"',
    'ปุ่มที่มีแค่ไอคอนให้ใช้ IconButton ซึ่งบังคับใส่ label',
    'ตอน loading ปุ่มใส่ aria-busy="true" และล็อกไม่ให้กดซ้ำให้เอง',
    'Contrast ของตัวหนังสือทุกสีผ่าน 4.5:1',
  ],
  props: buttonProps,
  code: '<Button variant="contained" color="primary" size="lg" icon={<PlusIcon />}>\n  เพิ่มหุ้น\n</Button>',
  related: ['Icon button & FAB', 'Segmented control'],
  next: 'Icon button & FAB',
};
