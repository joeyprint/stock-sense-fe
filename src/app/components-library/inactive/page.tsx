import { InactiveStockDemo } from '@/components/features/component-library/components/demos/InactiveStockDemo';
import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import { DocTable, Stage } from '@/components/features/component-library/components/doc/DocBlocks';
import { INACTIVE_RULES } from '@/components/features/component-library/docs/patterns';

export default function InactivePage() {
  return (
    <>
      <DocHeader title="หุ้น Inactive" summary="หุ้นที่ถูกถอดออกจากตลาดยังอยู่ใน Watchlist จนกว่าผู้ใช้จะลบเอง" />
      <DocSection
        id="demo"
        title="ตัวอย่าง"
        note="แตะแถว WBA เพื่อดูรายละเอียด หรือกดถังขยะเพื่อลบ · ข้อมูลสมมติ ไม่ได้ส่งไปที่ API"
      >
        <Stage>
          <InactiveStockDemo />
        </Stage>
      </DocSection>
      <DocSection id="rules" title="กติกา">
        <DocTable
          columns={[
            { key: 'topic', label: 'เรื่อง' },
            { key: 'rule', label: 'ทำอย่างไร' },
          ]}
          rows={INACTIVE_RULES}
        />
      </DocSection>
    </>
  );
}
