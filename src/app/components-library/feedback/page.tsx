import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import {
  AlertMatrix,
  ChipMatrix,
  DataDisplay,
} from '@/components/features/component-library/components/FeedbackBoard';
import { appChips } from '@/components/features/component-library/docs/chip';

export default function FeedbackPage() {
  return (
    <>
      <DocHeader
        title="Feedback & Data display"
        summary="Chip, สัญญาณ, Alert, ราคาขึ้นลง, Toast และ Skeleton · Badge แจ้งเตือนทำใน Phase 2"
      />
      <DocSection
        id="chips"
        title="Chip · 3 variant × 7 สี"
        note="สูง 24px · มุมโค้งเต็ม · Soft พื้น 50 ตัวหนังสือ 800 · Filled พื้น 500 ตัวหนังสือ 900 · Outlined กรอบ 600 ตัวหนังสือ 700"
      >
        <ChipMatrix />
      </DocSection>
      <DocSection id="signals" title="Signal chip ที่ใช้ในแอป" note="ไอคอน + คำ ไม่ใช้สีอย่างเดียว">
        {appChips}
      </DocSection>
      <DocSection id="alerts" title="Alert · Soft / Filled / Outlined">
        <AlertMatrix />
      </DocSection>
      <DocSection id="data" title="Data display">
        <DataDisplay />
      </DocSection>
    </>
  );
}
