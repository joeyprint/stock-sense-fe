import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import {
  Menus,
  Surfaces,
} from '@/components/features/component-library/components/NavigationBoard';

export default function NavigationPage() {
  return (
    <>
      <DocHeader
        title="Navigation & Surfaces"
        summary="เมนูของแต่ละขนาดจอ การ์ด และ sheet / modal · Tabs, Portfolio card และ Insight card ทำใน Phase 2"
      />
      <DocSection
        id="navigation"
        title="Navigation"
        note="เมนูชุดเดียวกันทุกขนาดจอ · Top bar ของมือถืออยู่ใน <Page> ดูที่ App Layout"
      >
        <Menus />
      </DocSection>
      <DocSection id="surfaces" title="Surfaces">
        <Surfaces />
      </DocSection>
    </>
  );
}
