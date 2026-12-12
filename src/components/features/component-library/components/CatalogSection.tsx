import { BellIcon, SparklesIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Segmented } from '@/components/ui/Segmented';
import { Switch } from '@/components/ui/Switch';
import { TextField } from '@/components/ui/TextField';
import { Fab } from '@/components/ui/Fab';
import { IconButton } from '@/components/ui/IconButton';
import { CATALOG } from '../catalog';
import { AutocompleteDemo } from './demos/AutocompleteDemo';
import { NavDemo } from './demos/NavDemo';
import { EmptyState } from '@/components/ui/EmptyState';
import { SampleCard } from '../docs/card';
import { signals } from '../docs/chip';
import { PriceChart } from '@/components/ui/PriceChart';
import { sampleBars } from './demos/sampleBars';
import { watchList } from '../docs/listRow';
import { topNavPicture } from '../docs/nav';
import { sheetPicture } from '../docs/sheetPictures';
import { PriceChange } from '@/components/ui/PriceChange';
import { watchlistRow } from '../docs/skeleton';
import { ToastPicture } from '../docs/toast';
import { ComponentCard } from './ComponentCard';

// Live previews for components that exist in code. Add one here when a component is built.
const PREVIEWS: Record<string, ReactNode> = {
  'Text field': (
    <TextField label="จำนวนหุ้น" defaultValue="0.555" suffix="หุ้น" className="w-full max-w-60" />
  ),
  'Search & Select': <AutocompleteDemo />,
  'Checkbox · Radio · Switch': (
    <div className="flex flex-col">
      <Checkbox label="RSI" defaultChecked />
      <Switch label="แจ้งเตือนราคา" defaultChecked />
    </div>
  ),
  'Segmented control': (
    <Segmented label="ช่วงเวลา" options={['1D', '1W', '1M', '1Y']} defaultValue="1M" />
  ),
  Alert: <Alert severity="warning" title="RSI ใกล้โซนร้อน" className="w-full max-w-64" />,
  Toast: <ToastPicture message="ลบ WBA ออกแล้ว" action="เลิกทำ" />,
  Skeleton: watchlistRow,
  'Empty state': (
    <EmptyState
      illustration="watchlist"
      title="ยังไม่มีหุ้น"
      headingLevel={3}
      className="py-0 [zoom:0.65]"
    />
  ),
  'Chip & Signal': signals,
  'Price change': (
    <div className="flex gap-3">
      <PriceChange value={2.14} />
      <PriceChange value={-0.69} />
    </div>
  ),
  'List row': watchList,
  Chart: (
    <PriceChart bars={sampleBars('1M')} summary="ตัวอย่างกราฟราคา" className="h-full lg:h-full" />
  ),
  'Tab bar': <NavDemo />,
  'Nav rail & Top nav': topNavPicture,
  Card: <SampleCard />,
  'Bottom sheet & Modal': sheetPicture,
  Button: (
    <>
      <Button size="sm">บันทึก</Button>
      <Button size="sm" variant="outlined">
        บันทึก
      </Button>
      <Button size="sm" variant="text">
        บันทึก
      </Button>
    </>
  ),
  'Icon button & FAB': (
    <>
      <IconButton icon={<BellIcon />} label="แจ้งเตือน" className="border border-border bg-white" />
      <Fab icon={<SparklesIcon />}>ถาม AI</Fab>
    </>
  ),
};

export function CatalogSection() {
  const ready = CATALOG.flatMap((group) => group.items).filter((item) => item.href).length;
  return (
    <div className="space-y-10">
      <p className="text-small text-muted-foreground">
        ทำแล้ว {ready} จาก 20 ตัว · ตัวที่ยังไม่ทำแสดงไว้ตาม Hi-fi เพื่อให้เห็นภาพรวม
      </p>
      {CATALOG.map(({ group, note, items }) => (
        <div key={group}>
          <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
            <h3 className="text-h3">{group}</h3>
            <span className="text-cap text-muted-foreground">
              {note} · {items.length} component
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <ComponentCard key={item.name} item={item} preview={PREVIEWS[item.name]} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
