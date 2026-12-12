'use client';

import { Bell, User } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { NAV_ITEMS, TOP_NAV_ITEMS } from '@/components/layout/navItems';
import { NavRail } from '@/components/layout/NavRail';
import { TabBar } from '@/components/layout/TabBar';
import { TopNav } from '@/components/layout/TopNav';
import { StockAutocomplete, type StockOption } from '@/components/shared/StockAutocomplete';
import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/lib/utils';

const SAMPLE_STOCKS: StockOption[] = [
  { symbol: 'NVDA', name: 'NVIDIA Corporation', exchange: 'NASDAQ' },
  { symbol: 'NVO', name: 'Novo Nordisk A/S', exchange: 'NYSE' },
  { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ' },
];

type NavDemoProps = {
  kind?: 'tab' | 'rail' | 'top';
  initial?: string;
  className?: string;
};

/** Menus you can click without leaving the docs: links only move the active item. */
export function NavDemo({ kind = 'tab', initial = '/', className }: NavDemoProps) {
  const [active, setActive] = useState(initial);
  const stayHere = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest('a');
    if (!link) return;
    event.preventDefault();
    setActive(link.getAttribute('href') ?? active);
  };
  return (
    <div
      onClickCapture={stayHere}
      className={cn(kind === 'tab' && 'w-full max-w-98', kind === 'top' && 'w-full', className)}
    >
      {kind === 'tab' && <TabBar items={NAV_ITEMS} active={active} />}
      {kind === 'rail' && <NavRail items={NAV_ITEMS} active={active} className="h-90" />}
      {kind === 'top' && (
        <TopNav
          items={TOP_NAV_ITEMS}
          active={active}
          search={<SampleSearch />}
          actions={
            <>
              <IconButton icon={<Bell />} label="แจ้งเตือน" />
              <IconButton icon={<User />} label="โปรไฟล์" />
            </>
          }
        />
      )}
    </div>
  );
}

function SampleSearch() {
  const [value, setValue] = useState('');
  const results = SAMPLE_STOCKS.filter(({ symbol }) => symbol.startsWith(value.toUpperCase()));
  return (
    <StockAutocomplete
      value={value}
      onValueChange={setValue}
      results={results}
      status="success"
      onSelect={({ symbol }) => setValue(symbol)}
    />
  );
}
