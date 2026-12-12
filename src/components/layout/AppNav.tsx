'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useSearchModal } from '@/components/features/search/containers/SearchModal';
import { ChatLauncher } from './ChatLauncher';
import { HeaderActions } from './HeaderLinks';
import { activeHref, CHAT_PAGE, NAV_ITEMS, SEARCH_PAGE, TOP_NAV_ITEMS } from './navItems';
import { NavRail } from './NavRail';
import { NotificationsPopover } from './NotificationsPopover';
import { TabBar } from './TabBar';
import { TopNav } from './TopNav';

type AppNavProps = {
  pathname?: string;
  /** Search box in the desktop top nav. */
  search?: ReactNode;
};

/**
 * Menus and the "ถาม AI" button for every screen size; CSS shows one menu: tab bar below 768px,
 * rail below 1280px, top nav from there. The chat page fills phones and tablets, so it has no menu
 * there. Order of layers: menus z-10, FAB z-20.
 */
export function AppNav({ pathname = '', search }: AppNavProps) {
  const active = activeHref(pathname);
  const searchModal = useSearchModal();
  return (
    <>
      <TopNav
        items={TOP_NAV_ITEMS}
        active={active}
        search={search}
        actions={<HeaderActions bell={<NotificationsPopover />} />}
        className="sticky top-0 z-10 hidden xl:block"
      />
      {pathname !== CHAT_PAGE && (
        <>
          <NavRail
            items={NAV_ITEMS}
            active={searchModal.isOpen ? SEARCH_PAGE : active}
            onSearch={pathname === SEARCH_PAGE ? undefined : searchModal.openSearch}
            className="sticky top-0 z-10 hidden h-dvh overflow-y-auto md:flex xl:hidden"
          />
          <TabBar
            items={NAV_ITEMS}
            active={active}
            className="fixed inset-x-0 bottom-0 z-10 md:hidden"
          />
        </>
      )}
      <ChatLauncher pathname={pathname} />
    </>
  );
}

/** Reads the URL, so it needs <Suspense fallback={<AppNav />}> (Cache Components). */
export function ActiveAppNav(props: Pick<AppNavProps, 'search'>) {
  return <AppNav {...props} pathname={usePathname()} />;
}
