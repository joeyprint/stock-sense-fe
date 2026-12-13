import { CheckIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { TOAST_ACTION, TOAST_FRAME } from '@/components/ui/Toast';
import { ToastDemo } from '../components/demos/ToastDemo';
import type { ComponentDocData } from './types';

/** Static picture of a toast (same classes as the real one) for tiles that can't fire toasts. */
export function ToastPicture({
  message,
  action,
  icon,
}: {
  message: string;
  action?: string;
  icon?: ReactNode;
}) {
  return (
    <div className={TOAST_FRAME}>
      {icon}
      <span>{message}</span>
      {action && <span className={TOAST_ACTION}>{action}</span>}
    </div>
  );
}

const undoToast = <ToastPicture message="ลบ WBA ออกแล้ว" action="เลิกทำ" />;

// Content of Hi-fi "Docs · Toast". Hi-fi has no States section.
export const toastDoc: ComponentDocData = {
  name: 'Toast',
  summary: 'แจ้งผลของสิ่งที่ผู้ใช้เพิ่งทำแบบสั้นๆ แล้วหายเอง มีปุ่มเลิกทำได้ 1 ปุ่ม',
  hero: (
    <div className="flex flex-col items-center gap-6">
      {undoToast}
      <ToastDemo />
    </div>
  ),
  anatomy: {
    preview: undoToast,
    parts: [
      { title: 'Container', detail: 'bg gray-800 · มุม 12 · เงา 0 6 16' },
      { title: 'ข้อความ', detail: '14px สีขาว · 1 บรรทัด' },
      { title: 'Action', detail: 'ปุ่ม Text primary-200 ตัวหนา' },
    ],
  },
  variants: [
    { title: 'ข้อความอย่างเดียว', preview: <ToastPicture message="บันทึกการซื้อ VOO แล้ว" /> },
    { title: 'มี Action', caption: 'เลิกทำ', preview: undoToast },
    {
      title: 'มีไอคอน',
      caption: 'ผลสำเร็จ',
      preview: <ToastPicture message="เพิ่ม NVDA เข้า Watchlist" icon={<CheckIcon aria-hidden />} />,
    },
  ],
  spec: [
    { property: 'พื้นหลัง', value: 'gray-800', classes: 'bg-gray-800' },
    {
      property: 'ตัวหนังสือ',
      value: 'ขาว 14px · action primary-200',
      classes: 'text-small text-white · text-primary-200',
    },
    { property: 'มุม · เงา', value: '12px · 0 6 16', classes: 'rounded-lg shadow-toast' },
    {
      property: 'ตำแหน่ง',
      value: 'ล่างกลาง · มือถือเหนือ tab bar 16 · desktop ล่าง 32',
      classes: 'bottom-[calc(var(--tab-bar-height)+1rem)] lg:bottom-8',
    },
    {
      property: 'เวลา',
      value: '4 วิ · มี action 6 วิ · hover/focus หยุดนับ',
      classes: 'duration (Radix Toast)',
    },
    { property: 'จำนวน', value: 'ครั้งละ 1 อัน อันใหม่แทนอันเก่า', classes: 'toast() แทนที่อันเดิม' },
    { property: 'Z-index', value: '50', classes: 'z-50' },
  ],
  usage: [
    { good: true, text: 'ใช้ยืนยันผลที่เพิ่งทำ และให้เลิกทำได้ทันที', preview: undoToast },
    {
      good: false,
      text: 'ใส่ข้อความ error ที่ต้องแก้ไข เพราะหายเองก่อนอ่านทัน (ใช้ Alert)',
      preview: <ToastPicture message="บันทึกไม่ได้ ตรวจสอบจำนวนหุ้น" />,
    },
  ],
  a11y: [
    'ใช้ Radix Toast แบบ background: ประกาศผ่าน aria-live="polite"',
    'ไม่ย้ายโฟกัสไปที่ toast (กด F8 เพื่อไปที่ toast ได้)',
    'ปุ่มเลิกทำกดด้วยคีย์บอร์ดได้ และหยุดนับเวลาเมื่อโฟกัสหรือชี้เมาส์อยู่',
  ],
  props: [
    { name: 'message', type: 'string', defaultValue: '–', description: 'ข้อความ 1 บรรทัด' },
    { name: 'action', type: '{ label, onClick }', defaultValue: '–', description: 'เช่น เลิกทำ' },
    {
      name: 'duration',
      type: 'number',
      defaultValue: '4000 (มี action 6000)',
      description: 'มิลลิวินาที',
    },
    { name: 'icon', type: 'ReactNode', defaultValue: '–', description: 'ไอคอนหน้าข้อความ' },
    {
      name: 'onClose',
      type: '() => void',
      defaultValue: '–',
      description: 'toast หายไปโดยไม่ได้กด action (หมดเวลา ปิด หรือถูกแทนที่)',
    },
  ],
  code: '// <Toaster /> อยู่ใน root layout แล้ว เรียกได้จากทุกที่\ntoast("ลบ WBA ออกแล้ว", { action: { label: "เลิกทำ", onClick: undo } });',
  related: ['Alert', 'List row'],
  prev: 'Alert',
  next: 'Skeleton',
};
