import { Bell, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Fab } from '@/components/ui/Fab';
import { IconButton } from '@/components/ui/IconButton';
import { CATALOG } from '../catalog';
import { ComponentCard } from './ComponentCard';

// Live previews for components that exist in code. Add one here when a component is built.
const PREVIEWS: Record<string, ReactNode> = {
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
      <IconButton icon={<Bell />} label="แจ้งเตือน" className="border border-border bg-white" />
      <Fab icon={<Sparkles />}>ถาม AI</Fab>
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
