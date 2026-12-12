import { Alert, ALERT_SEVERITIES } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ClosableAlertDemo } from '../components/demos/ClosableAlertDemo';
import { alertProps, alertSpec } from './alertSpec';
import type { ComponentDocData } from './types';

// Sample messages per severity, taken from the Hi-fi board.
const MESSAGES = {
  success: { title: 'บันทึกแล้ว', detail: 'เพิ่ม VOO 0.555 หุ้นเข้าพอร์ต' },
  warning: { title: 'RSI ใกล้โซนร้อน', detail: 'อาจแบ่งเข้า 2 ไม้' },
  error: { title: 'โหลดราคาไม่สำเร็จ', detail: 'ลองใหม่อีกครั้ง' },
  info: { title: 'ข้อมูลล่าช้า 15 นาที', detail: 'ราคาจาก IEX' },
};

function AllSeverities({ variant }: { variant: 'soft' | 'filled' | 'outlined' }) {
  return (
    <div className="flex w-full flex-col gap-2">
      {ALERT_SEVERITIES.map((severity) => (
        <Alert
          key={severity}
          severity={severity}
          variant={variant}
          title={MESSAGES[severity].title}
        >
          {MESSAGES[severity].detail}
        </Alert>
      ))}
    </div>
  );
}

const retry = (
  <Button variant="text" color="error" size="sm">
    ลองใหม่
  </Button>
);

// Content of Hi-fi "Docs · Alert". Hi-fi has no States section; the last 3 variants show optional parts.
export const alertDoc: ComponentDocData = {
  name: 'Alert',
  summary: 'ข้อความแจ้งในหน้า สำหรับเรื่องที่ผู้ใช้ควรรู้แต่ไม่ต้องหยุดทำงาน มี 4 ระดับตามความหมาย',
  hero: (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Alert severity="warning" title="RSI ใกล้โซนร้อน">
        อาจแบ่งเข้า 2 ไม้
      </Alert>
      <Alert severity="success" title="บันทึกแล้ว">
        เพิ่ม VOO 0.555 หุ้นเข้าพอร์ต
      </Alert>
    </div>
  ),
  anatomy: {
    preview: (
      <Alert severity="warning" title="RSI ใกล้โซนร้อน" className="w-full max-w-72">
        อาจแบ่งเข้า 2 ไม้
      </Alert>
    ),
    parts: [
      { title: 'Container', detail: 'padding 12 / 16 · มุม 12 · กรอบ 1px' },
      { title: 'Icon', detail: '18px · บอกระดับ ไม่ใช้สีอย่างเดียว' },
      { title: 'หัวข้อ', detail: '14px ตัวหนา' },
      { title: 'รายละเอียด', detail: '14px · 1–2 บรรทัด' },
    ],
  },
  variants: [
    { title: 'Soft', caption: 'ใช้บ่อยสุด', preview: <AllSeverities variant="soft" /> },
    { title: 'Filled', caption: 'เรื่องสำคัญมาก', preview: <AllSeverities variant="filled" /> },
    {
      title: 'Outlined',
      caption: 'บนพื้นสี',
      preview: (
        <div className="w-full rounded-lg bg-primary-50 p-3">
          <AllSeverities variant="outlined" />
        </div>
      ),
    },
    {
      title: 'มีปุ่ม action',
      caption: 'Text button 1 ปุ่ม',
      preview: <Alert severity="error" title="โหลดราคาไม่สำเร็จ" action={retry} className="w-full" />,
    },
    {
      title: 'ปิดได้',
      caption: 'onClose',
      preview: <ClosableAlertDemo />,
    },
    {
      title: 'หัวข้ออย่างเดียว',
      preview: <Alert severity="success" title="บันทึกแล้ว" className="w-full" />,
    },
  ],
  spec: alertSpec,
  usage: [
    {
      good: true,
      text: 'บอกว่าเกิดอะไรขึ้นและควรทำอะไรต่อ',
      preview: (
        <Alert severity="error" title="โหลดราคาไม่สำเร็จ" className="w-full max-w-64">
          ลองใหม่อีกครั้ง
        </Alert>
      ),
    },
    {
      good: false,
      text: 'ใช้ Alert แจ้งผลที่เพิ่งทำเสร็จ ให้ใช้ Toast แทน',
      preview: (
        <Alert severity="success" variant="filled" title="บันทึกแล้ว" className="w-full max-w-64">
          เพิ่ม VOO 0.555 หุ้นเข้าพอร์ต
        </Alert>
      ),
    },
  ],
  a11y: [
    'ใช้ role="status" สำหรับข้อมูลทั่วไป และ role="alert" เฉพาะ error ที่ต้องรู้ทันที (ตั้งให้เองตาม severity)',
    'มีไอคอนคู่กับสีทุกครั้ง',
    'ปุ่มปิดมี aria-label="ปิดข้อความ"',
  ],
  props: alertProps,
  code: '<Alert severity="warning" title="RSI ใกล้โซนร้อน">อาจแบ่งเข้า 2 ไม้</Alert>',
  related: ['Toast', 'Chip & Signal'],
  prev: 'Segmented control',
  next: 'Toast',
};
