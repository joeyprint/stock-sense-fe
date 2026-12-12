import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import { DocTable } from '@/components/features/component-library/components/doc/DocBlocks';
import { LayoutAnatomy } from '@/components/features/component-library/components/LayoutPictures';
import {
  LayersAndRules,
  PageColumns,
} from '@/components/features/component-library/components/LayoutRules';
import { BREAKPOINTS, PAGE_CODE } from '@/components/features/component-library/docs/appLayout';

export default function AppLayoutPage() {
  return (
    <>
      <DocHeader
        title="App Layout"
        summary="โครงหน้าแอปของแต่ละขนาดจอ: ตำแหน่งเมนู header grid margin gutter และการจัดวางแต่ละหน้า"
      />
      <DocSection id="anatomy" title="Layout anatomy" note="ดูของจริงได้ที่หน้าแอป แล้วย่อขยายจอ">
        <LayoutAnatomy />
      </DocSection>
      <DocSection id="breakpoints" title="Breakpoint & Grid">
        <DocTable
          columns={[
            { key: 'property', label: '' },
            { key: 'mobile', label: 'Mobile' },
            { key: 'tablet', label: 'Tablet' },
            { key: 'desktop', label: 'Desktop' },
          ]}
          rows={BREAKPOINTS}
        />
      </DocSection>
      <DocSection
        id="pages"
        title="Layout ของแต่ละหน้า"
        note="แต่ละส่วนกินกี่คอลัมน์ · มือถือเรียงเป็นคอลัมน์เดียวตามลำดับความสำคัญ"
      >
        <PageColumns />
      </DocSection>
      <DocSection id="layers" title="Layering & กติกา">
        <LayersAndRules />
      </DocSection>
      <DocSection
        id="dev"
        title="สำหรับ Dev"
        note="ทุกหน้าใน src/app/(app) ได้เมนูและปุ่มถาม AI จาก AppLayout เอง หน้าใหม่แค่ใช้ <Page> · หน้าย่อยใส่ backHref"
      >
        <pre className="overflow-x-auto rounded-xl bg-primary-900 p-4 text-small text-primary-50">
          {PAGE_CODE}
        </pre>
      </DocSection>
    </>
  );
}
