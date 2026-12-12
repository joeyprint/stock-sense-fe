import {
  BellIcon,
  PlusIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  StarIcon,
  Trash2Icon,
  XIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Fab } from '@/components/ui/Fab';
import { IconButton } from '@/components/ui/IconButton';

function Column({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-cap font-bold">{title}</p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
      {note && <p className="text-cap text-muted-foreground">{note}</p>}
    </div>
  );
}

/** Hi-fi "Size & Type": sizes, icons, icon buttons, FAB, loading and full width. */
export function ButtonTypes() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
      <Column title="Size · S 32 / M 40 / L 48" note="S, M ต้องมีพื้นที่กดรอบตัว 48px · ค่าเริ่มต้น M">
        <Button size="sm">บันทึก</Button>
        <Button>บันทึก</Button>
        <Button size="lg">บันทึก</Button>
      </Column>
      <Column title="With icon">
        <Button icon={<PlusIcon />}>เพิ่มหุ้น</Button>
        <Button variant="outlined" icon={<SlidersHorizontalIcon />}>
          Indicator
        </Button>
        <Button color="secondary" icon={<SparklesIcon />}>
          ถาม AI
        </Button>
      </Column>
      <Column title="Icon button · 48×48" note="variant: ghost · tonal · toggle (pressed) · danger">
        <IconButton icon={<BellIcon />} label="แจ้งเตือน" />
        <IconButton icon={<XIcon />} label="ปิด" variant="tonal" />
        <IconButton
          icon={<StarIcon className="fill-current" />}
          label="นำออกจาก Watchlist"
          pressed
        />
        <IconButton icon={<Trash2Icon />} label="ลบ" variant="danger" />
        <IconButton icon={<BellIcon />} label="ปิดใช้งาน" disabled />
      </Column>
      <Column title="FAB · Loading · Full width">
        <Fab icon={<SparklesIcon />}>ถาม AI</Fab>
        <Button loading>กำลังบันทึก</Button>
        <Button fullWidth>บันทึก</Button>
      </Column>
    </div>
  );
}
