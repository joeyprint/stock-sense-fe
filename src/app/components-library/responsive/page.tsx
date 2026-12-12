import Link from 'next/link';
import { LIBRARY_ROOT } from '@/components/features/component-library/catalogItem';
import { ResponsiveDemo } from '@/components/features/component-library/components/demos/ResponsiveDemo';
import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import { DocTable } from '@/components/features/component-library/components/doc/DocBlocks';
import { RESPONSIVE_RULES } from '@/components/features/component-library/docs/patterns';

export default function ResponsivePage() {
  return (
    <>
      <DocHeader
        title="Responsive"
        summary="หน้าเดียวกันบนมือถือ tablet และ desktop: เนื้อหาชุดเดียว เปลี่ยนแค่การจัดวาง"
      />
      <DocSection
        id="demo"
        title="ลองดูหน้าจริง"
        note="เลือกหน้าและขนาดจอ ใช้งานได้เหมือนแอปจริง · กรอบใหญ่กว่าจอให้เลื่อนดู"
      >
        <ResponsiveDemo />
      </DocSection>
      <DocSection
        id="rules"
        title="กติกา"
        note={
          <>
            ตัวเลขของแต่ละขนาดจอ (grid, margin, เมนู) อยู่ที่หน้า{' '}
            <Link
              href={`${LIBRARY_ROOT}/app-layout#breakpoints`}
              className="font-bold underline underline-offset-4"
            >
              App Layout
            </Link>
          </>
        }
      >
        <DocTable
          columns={[
            { key: 'topic', label: 'เรื่อง' },
            { key: 'rule', label: 'ทำอย่างไร' },
          ]}
          rows={RESPONSIVE_RULES}
        />
      </DocSection>
    </>
  );
}
