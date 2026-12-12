import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import {
  RadiusScale,
  ShadowScale,
  SpacingScale,
} from '@/components/features/component-library/components/ShapeTokens';
import { TypeScale } from '@/components/features/component-library/components/TypeScale';

export default function TypographyPage() {
  return (
    <>
      <DocHeader
        title="Typography & Spacing"
        summary="Lato (อังกฤษ ตัวเลข) + Chakra Petch (ไทย) · line-height ลงตัวกับ grid 4/8 และเผื่อพื้นที่วรรณยุกต์ไทย"
      />
      <DocSection id="type" title="ตัวอักษร 7 ระดับ">
        <TypeScale />
      </DocSection>
      <DocSection
        id="spacing"
        title="Spacing · 8dp grid"
        note="Hi-fi นับหน่วย 8 · Tailwind ใช้หน่วย 4 (shadcn ต้องใช้แบบนี้) เลขใน class จึงเป็น 2 เท่า · 4 และ 12 ใช้ได้เฉพาะของชิ้นเล็กในคอมโพเนนต์"
      >
        <SpacingScale />
      </DocSection>
      <DocSection
        id="radius"
        title="Radius"
        note="ชื่อตรงกับ Hi-fi ไม่ใช่ค่าเดิมของ Tailwind (Tailwind lg = 8px) และไม่มี xs / 3xl / 4xl ถ้าคอมโพเนนต์จาก shadcn ใช้ชื่อพวกนั้น ให้เปลี่ยนเป็นชุดนี้"
      >
        <RadiusScale />
      </DocSection>
      <DocSection id="elevation" title="Elevation">
        <ShadowScale />
      </DocSection>
    </>
  );
}
