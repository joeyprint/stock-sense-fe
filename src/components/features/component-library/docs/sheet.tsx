import { SheetDemo } from '../components/demos/SheetDemo';
import { modalPicture, sheetPicture } from './sheetPictures';
import { sheetProps, sheetSpec } from './sheetSpec';
import type { ComponentDocData } from './types';

// Content of Hi-fi "Docs · Bottom sheet & Modal". Hi-fi has no States section.
export const sheetDoc: ComponentDocData = {
  name: 'Bottom sheet & Modal',
  summary:
    'ป๊อปอัปสำหรับงานย่อยที่ไม่ต้องออกจากหน้า บนมือถือเป็น bottom sheet และบน tablet / desktop เป็น modal กลางจอ',
  hero: (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-6">
        {sheetPicture}
        {modalPicture}
      </div>
      <SheetDemo label="ลองเปิด (ตามขนาดจอ)" />
    </div>
  ),
  anatomy: {
    preview: sheetPicture,
    parts: [
      { title: 'Scrim', detail: 'gray-900 โปร่ง 40%' },
      { title: 'Handle', detail: '32×4 · gray-300 · เฉพาะ bottom sheet' },
      { title: 'Header', detail: 'หัวข้อ + ปุ่มปิด 48' },
      { title: 'เนื้อหา', detail: 'เลื่อนได้ · สูงสุด 90% ของจอ' },
    ],
  },
  variants: [
    {
      title: 'Bottom sheet',
      caption: 'มือถือ · variant="sheet"',
      preview: <SheetDemo label="เปิด bottom sheet" variant="sheet" />,
    },
    {
      title: 'Modal',
      caption: 'tablet / desktop · กว้าง 560 · variant="modal"',
      preview: <SheetDemo label="เปิด modal" variant="modal" />,
    },
    {
      title: 'เต็มจอ',
      caption: 'variant="full" · ใช้กับกราฟในหน้า Stock',
      preview: <SheetDemo label="เปิดเต็มจอ" variant="full" />,
    },
    {
      title: 'แตะ scrim แล้วไม่ปิด',
      caption: 'ฟอร์มที่กรอกค้าง · dismissible={false}',
      preview: <SheetDemo label="เปิดแบบไม่ปิดเอง" dismissible={false} />,
    },
  ],
  spec: sheetSpec,
  usage: [
    {
      good: true,
      text: 'ใช้กับงานสั้นๆ เช่น บันทึกการซื้อขาย หรือดูรายละเอียดหุ้น inactive',
      preview: modalPicture,
    },
    {
      good: false,
      text: 'เปิดป๊อปอัปซ้อนป๊อปอัป หรือใช้แทนช่องค้นหา',
      preview: (
        <div className="relative h-28 w-52" aria-hidden>
          <div className="absolute top-0 left-0 h-22 w-40 rounded-lg border border-border bg-white" />
          <div className="absolute right-0 bottom-0 h-22 w-40 rounded-lg bg-white shadow-sheet" />
        </div>
      ),
    },
  ],
  a11y: [
    'ใช้ role="dialog" + aria-modal="true" + aria-labelledby (ชี้ไปที่ title)',
    'ย้ายโฟกัสเข้า และวนโฟกัสอยู่ในป๊อปอัป ปิดแล้วคืนโฟกัสที่ปุ่มเดิม',
    'ปิดได้ด้วย Esc, ปุ่มปิด, ปุ่มย้อนกลับของเบราว์เซอร์ และแตะ scrim (ยกเว้นฟอร์มที่กรอกค้าง)',
    'ล็อกการเลื่อนหน้าข้างหลัง · ไม่มี animation เมื่อเครื่องตั้ง reduce motion',
  ],
  props: sheetProps,
  code: '<Sheet open={open} title="บันทึกการซื้อขาย" onClose={close}>\n  <TradeForm />\n</Sheet>',
  related: ['Card', 'Button'],
  prev: 'Card',
};
