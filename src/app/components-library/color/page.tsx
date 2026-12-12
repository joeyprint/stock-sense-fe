import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import { DomainColors } from '@/components/features/component-library/components/DomainColors';
import { PaletteSwatches } from '@/components/features/component-library/components/PaletteSwatches';
import { SemanticTable } from '@/components/features/component-library/components/SemanticTable';

export default function ColorPage() {
  return (
    <>
      <DocHeader
        title="Color"
        summary="7 ชุด × 50–900 · ขั้น 500 คือสีหลัก · ตัวหนังสือบนพื้น 500 ใช้ 900 · บนพื้นขาวใช้ 700 · ต้นฉบับอยู่ที่ src/styles/globals.css"
      />
      <DocSection
        id="palette"
        title="Palette"
        note="class: bg-primary-500, text-success-700, border-gray-200 …"
      >
        <PaletteSwatches />
      </DocSection>
      <DocSection
        id="semantic"
        title="ชื่อตามหน้าที่ (ที่ shadcn ใช้)"
        note="คอมโพเนนต์ของ shadcn อ่านชื่อพวกนี้ ทุกชื่อชี้ไปที่ palette แก้ที่ :root ใน globals.css ที่เดียว"
      >
        <SemanticTable />
      </DocSection>
      <DocSection
        id="domain"
        title="สีของหุ้น: ใช้ palette ตรง"
        note="ราคาขึ้น/ลง แท่งเทียน และป้ายสัญญาณไม่มีชื่อแยก · ป้าย: พื้น 50 + ตัวหนังสือ 700"
      >
        <DomainColors />
      </DocSection>
    </>
  );
}
