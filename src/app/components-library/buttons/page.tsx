import { ButtonMatrix } from '@/components/features/component-library/components/ButtonMatrix';
import { ButtonTypes } from '@/components/features/component-library/components/ButtonTypes';
import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';

export default function ButtonsPage() {
  return (
    <>
      <DocHeader
        title="Buttons"
        summary="3 variant × 6 สี × 3 state · ตัวหนังสือบนพื้น 500 ใช้ 900 · บนพื้นขาวใช้ 700 · กรอบใช้ 600 ให้ผ่าน 3:1"
      />
      <DocSection
        id="variants"
        title="Variant × Color"
        note="<Button variant color size> · ทุกปุ่มสูงอย่างน้อย 32px · มุมโค้ง 12px · Lato Bold · ชี้เมาส์เพื่อดู hover"
      >
        <ButtonMatrix />
      </DocSection>
      <DocSection
        id="types"
        title="Size & Type"
        note="<IconButton icon label variant pressed> ต้องมี label เสมอ · <Fab> สำหรับถาม AI · loading คงสีเดิมแต่กดไม่ได้"
      >
        <ButtonTypes />
      </DocSection>
    </>
  );
}
