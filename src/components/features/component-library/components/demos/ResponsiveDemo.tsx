'use client';

import { useState } from 'react';
import { Segmented } from '@/components/ui/Segmented';

const PAGES: Record<string, string> = {
  Overview: '/',
  ค้นหา: '/search',
  แจ้งเตือน: '/notifications',
  แชท: '/chat',
};
// Full class names so Tailwind can see them.
const SCREENS: Record<string, string> = {
  'Mobile 390': 'w-[390px]',
  'Tablet 834': 'w-[834px]',
  'Desktop 1280': 'w-[1280px]',
};

/** The real app in a frame of each screen size, so this page never goes out of date. */
export function ResponsiveDemo() {
  const [page, setPage] = useState('Overview');
  const [screen, setScreen] = useState('Mobile 390');
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Segmented label="หน้า" options={Object.keys(PAGES)} value={page} onChange={setPage} />
        <Segmented
          label="ขนาดจอ"
          options={Object.keys(SCREENS)}
          value={screen}
          onChange={setScreen}
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-gray-100 p-4">
        <iframe
          key={page}
          src={PAGES[page]}
          title={`${page} บนจอ ${screen}`}
          className={`mx-auto box-content block h-[720px] rounded-lg border border-border bg-white ${SCREENS[screen]}`}
        />
      </div>
    </div>
  );
}
