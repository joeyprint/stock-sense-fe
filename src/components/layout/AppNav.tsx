'use client';

import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fab } from '@/components/ui/Fab';
import { HeaderActions, SearchLink } from './HeaderLinks';
import { activeHref, NAV_ITEMS, TOP_NAV_ITEMS } from './navItems';
import { NavRail } from './NavRail';
import { TabBar } from './TabBar';
import { TopNav } from './TopNav';

const PAGES_WITHOUT_FAB = ['/chat', '/search'];

/**
 * Menus and the "ถาม AI" button for every screen size; CSS shows one menu: tab bar below 768px,
 * rail below 1280px, top nav from there. Order of layers: menus z-10, FAB z-20.
 */
export function AppNav({ pathname = '' }: { pathname?: string }) {
  const active = activeHref(pathname);
  return (
    <>
      <TopNav
        items={TOP_NAV_ITEMS}
        active={active}
        search={<SearchLink />}
        actions={<HeaderActions />}
        className="sticky top-0 z-10 hidden xl:block"
      />
      <NavRail
        items={NAV_ITEMS}
        active={active}
        className="sticky top-0 z-10 hidden h-dvh overflow-y-auto md:flex xl:hidden"
      />
      <TabBar
        items={NAV_ITEMS}
        active={active}
        className="fixed inset-x-0 bottom-0 z-10 md:hidden"
      />
      {!PAGES_WITHOUT_FAB.includes(pathname) && (
        <Fab
          asChild
          icon={null}
          className="fixed right-4 bottom-[calc(var(--tab-bar-height)+1rem)] z-20 md:right-6 md:bottom-6 xl:right-8 xl:bottom-8"
        >
          <Link href="/chat">
            <Sparkles aria-hidden />
            ถาม AI
          </Link>
        </Fab>
      )}
    </>
  );
}

/** Reads the URL, so it needs <Suspense fallback={<AppNav />}> (Cache Components). */
export function ActiveAppNav() {
  return <AppNav pathname={usePathname()} />;
}
