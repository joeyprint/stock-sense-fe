import { SampleCard } from '../docs/card';
import { modalPicture, sheetPicture } from '../docs/sheetPictures';
import { NavDemo } from './demos/NavDemo';
import { SheetDemo } from './demos/SheetDemo';
import { WatchRowDemo } from './demos/WatchRowDemo';
import { DocGroup } from './Doc';

/** Hi-fi "Navigation": the main menu of each screen size. */
export function Menus() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-x-12 gap-y-8">
        <DocGroup title="Mobile · Tab bar 64px" note="ลองกดได้ เมนูไม่พาออกจากหน้านี้">
          <NavDemo className="w-98 overflow-hidden rounded-xl border border-border" />
        </DocGroup>
        <DocGroup title="Tablet · Rail 88px">
          <NavDemo kind="rail" className="overflow-hidden rounded-xl border border-border" />
        </DocGroup>
      </div>
      <DocGroup title="Desktop · Top nav 72px" note="จอแคบเลื่อนดูได้">
        <div className="w-0 min-w-full overflow-x-auto xl:overflow-visible">
          <NavDemo kind="top" className="min-w-215 border border-b-0 border-border" />
        </div>
      </DocGroup>
    </div>
  );
}

/** Hi-fi "Surfaces". Portfolio card and Insight card come in Phase 2. */
export function Surfaces() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <DocGroup title="List row · Default / Inactive">
        <WatchRowDemo tickers={['AAPL', 'WBA']} />
      </DocGroup>
      <DocGroup title="Card" note="พื้นขาว · กรอบ 1px · มุม 16 · เงาบาง">
        <SampleCard />
      </DocGroup>
      <DocGroup title="Bottom sheet · มือถือ">{sheetPicture}</DocGroup>
      <DocGroup title="Modal · tablet และ desktop">{modalPicture}</DocGroup>
      <DocGroup title="ลองของจริง" note="ย่อขยายจอเพื่อดูทั้งสองแบบ">
        <SheetDemo label="เปิด sheet / modal" />
      </DocGroup>
    </div>
  );
}
