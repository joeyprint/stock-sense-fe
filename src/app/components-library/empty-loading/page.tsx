import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import { DocTable, Tiles } from '@/components/features/component-library/components/doc/DocBlocks';
import { LoadingScreens } from '@/components/features/component-library/components/LoadingScreens';
import { emptyWatchlist } from '@/components/features/component-library/docs/emptyState';
import { WAITING_STATES } from '@/components/features/component-library/docs/patterns';

const EMPTY_SCREENS = [
  { title: 'ยังไม่มีข้อมูล', caption: 'Overview ผู้ใช้ใหม่', preview: emptyWatchlist },
  {
    title: 'ค้นหาไม่พบ',
    caption: 'หน้าค้นหา',
    preview: (
      <EmptyState
        illustration="search"
        title="ไม่พบ “ZZZZ”"
        description="ลองเช็กตัวสะกด หรือค้นด้วยชื่อบริษัท เช่น “Nvidia”"
        headingLevel={3}
      />
    ),
  },
  {
    title: 'โหลดไม่สำเร็จ',
    caption: 'เน็ตหรือ server ล่ม',
    preview: (
      <EmptyState
        illustration="search"
        title="ค้นหาไม่ได้ตอนนี้"
        description="เช็กอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง"
        action={<Button variant="outlined">ลองใหม่</Button>}
        headingLevel={3}
      />
    ),
  },
];

export default function EmptyLoadingPage() {
  return (
    <>
      <DocHeader
        title="Empty & Loading"
        summary="ทุกส่วนที่ดึงข้อมูลต้องมีครบ: กำลังโหลด ว่าง ไม่พบ และโหลดไม่สำเร็จ"
      />
      <DocSection id="choose" title="ใช้อะไรเมื่อไร">
        <DocTable
          columns={[
            { key: 'state', label: 'สถานะ' },
            { key: 'use', label: 'ใช้' },
            { key: 'detail', label: 'หมายเหตุ' },
          ]}
          rows={WAITING_STATES}
        />
      </DocSection>
      <DocSection
        id="loading"
        title="กำลังโหลด"
        note="ข้อความที่รู้อยู่แล้วแสดงของจริง ส่วนที่รอ API เป็น skeleton · มือถือกว้าง 390"
      >
        <LoadingScreens />
      </DocSection>
      <DocSection id="empty" title="ว่าง ไม่พบ และโหลดไม่สำเร็จ">
        <Tiles tiles={EMPTY_SCREENS} className="md:grid-cols-2 xl:grid-cols-3" />
      </DocSection>
    </>
  );
}
