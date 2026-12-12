import { Suspense, type ReactNode } from 'react';
import { NavSearch } from '@/components/features/search/containers/NavSearch';
import { SearchModalProvider } from '@/components/features/search/containers/SearchModal';
import { ActiveAppNav, AppNav } from './AppNav';

/** Shell around every app page (Hi-fi "App Layout"). Each page renders a <Page> inside it. */
export function AppLayout({ children }: { children: ReactNode }) {
  return (
    // data-app-layout sets --tab-bar-height (globals.css), which the toast outside this tree needs too.
    <div
      data-app-layout
      className="group/app min-h-dvh pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] md:flex xl:block"
    >
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-lg bg-primary-900 px-4 py-3 text-small font-bold text-white focus:translate-y-0"
      >
        ข้ามไปเนื้อหา
      </a>
      <SearchModalProvider>
        <Suspense fallback={<AppNav search={<NavSearch />} />}>
          <ActiveAppNav search={<NavSearch />} />
        </Suspense>
        {/* Desktop: content shrinks beside the open chat panel. */}
        <div className="min-w-0 flex-1 xl:group-has-data-chat-panel/app:pr-100">{children}</div>
      </SearchModalProvider>
    </div>
  );
}
