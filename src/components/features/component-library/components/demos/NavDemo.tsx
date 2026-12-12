'use client';

import { useState, type MouseEvent } from 'react';
import { NAV_ITEMS } from '@/components/layout/navItems';
import { TabBar } from '@/components/layout/TabBar';

/** Menu you can click without leaving the docs: links only move the active tab. */
export function NavDemo({ initial = '/' }: { initial?: string }) {
  const [active, setActive] = useState(initial);
  const stayHere = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest('a');
    if (!link) return;
    event.preventDefault();
    setActive(link.getAttribute('href') ?? active);
  };
  return (
    <div onClickCapture={stayHere} className="w-full max-w-98">
      <TabBar items={NAV_ITEMS} active={active} />
    </div>
  );
}
