import { CatalogSection } from '@/components/features/component-library/components/CatalogSection';
import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import { FoundationCards } from '@/components/features/component-library/components/FoundationCards';
import {
  OverviewStats,
  Principles,
  RulesToRemember,
} from '@/components/features/component-library/components/OverviewIntro';

export default function ComponentLibraryOverview() {
  return (
    <>
      <div className="space-y-6">
        <DocHeader
          title="StockSense Design System"
          summary="ชุด component และกติกาที่ใช้ทั้งแอป ให้มือถือ tablet และ desktop หน้าตาเดียวกัน ตัวเลขอ่านง่าย และสีบอกความหมายเสมอ"
        />
        <OverviewStats />
      </div>
      <DocSection id="principles" title="หลักการออกแบบ">
        <Principles />
      </DocSection>
      <DocSection
        id="foundations"
        title="Foundations"
        note="พื้นฐานที่ทุก component ใช้ร่วมกัน แตะการ์ดเพื่อดูรายละเอียด"
      >
        <FoundationCards />
      </DocSection>
      <DocSection
        id="components"
        title="Components · 20 ตัว"
        note="ตัวอย่างจริงของแต่ละ component แตะการ์ดเพื่อดูทุก variant และ state"
      >
        <CatalogSection />
      </DocSection>
      <DocSection id="rules" title="กติกาที่ต้องจำ">
        <RulesToRemember />
      </DocSection>
      <p className="border-t border-border pt-6 text-cap text-muted-foreground">
        StockSense Design System · ต้นฉบับแบบอยู่ใน Hi-fi (Component Library · Overview) ·
        ตัวเลขในตัวอย่างเป็นข้อมูลสมมติ ไม่ใช่คำแนะนำการลงทุน
      </p>
    </>
  );
}
