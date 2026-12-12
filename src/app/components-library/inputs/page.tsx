import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import {
  FieldStates,
  SelectionControls,
} from '@/components/features/component-library/components/InputsBoard';

export default function InputsPage() {
  return (
    <>
      <DocHeader
        title="Inputs & Selection"
        summary="ช่องกรอก ตัวเลือก และสวิตช์ · ขนาดตัวอักษรในช่องกรอก 16px เพื่อไม่ให้ iOS ซูมหน้าเอง"
      />
      <DocSection
        id="fields"
        title="Text field"
        note="สูง 48px · กรอบ 1px · focus กรอบ 2px primary-500 + วงแสง primary-100 · error กรอบ error-600 ข้อความ error-700"
      >
        <FieldStates />
      </DocSection>
      <DocSection
        id="selection"
        title="Selection"
        note="กดได้ทั้งแถว 48px · เลือกแล้ว primary-500 · ยังไม่เลือกกรอบ primary-600"
      >
        <SelectionControls />
      </DocSection>
    </>
  );
}
