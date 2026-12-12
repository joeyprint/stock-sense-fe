import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { CatalogItem } from '../catalog';
import { Pill } from './Doc';

/** Catalog card: live preview on top, name + status + meta below. Planned items have no link. */
export function ComponentCard({ item, preview }: { item: CatalogItem; preview?: ReactNode }) {
  const body = (
    <>
      <div className="flex h-37 items-center justify-center gap-2 overflow-hidden border-b border-border bg-gray-50 p-4">
        {preview ?? <span className="text-small text-gray-500">ยังไม่ได้ทำ · ดูแบบใน Hi-fi</span>}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <strong className="text-body">{item.name}</strong>
          {item.href ? (
            <Pill className="bg-success-50 text-success-800">พร้อมใช้</Pill>
          ) : (
            <Pill className="bg-gray-100 text-gray-700">ยังไม่ทำ</Pill>
          )}
        </div>
        <p className="text-small text-muted-foreground">{item.description}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-cap font-bold text-muted-foreground">{item.meta}</span>
          {item.href && (
            <span className="flex items-center gap-1 text-small font-bold text-primary-700">
              ดูรายละเอียด <ChevronRight className="size-4" aria-hidden />
            </span>
          )}
        </div>
      </div>
    </>
  );
  const card = 'flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card';
  return item.href ? (
    <Link href={item.href} className={`${card} transition-colors hover:border-primary-300`}>
      {body}
    </Link>
  ) : (
    <div className={`${card} opacity-80`}>{body}</div>
  );
}
