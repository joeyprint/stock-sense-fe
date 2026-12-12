import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Small drawings of the app shell; the live one is the app itself.
const MENU = 'grid place-items-center bg-primary-100 text-cap font-bold text-primary-800';

function Screen({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      aria-hidden
      className={cn(
        'relative h-72 overflow-hidden rounded-xl border border-primary-300 bg-gray-50',
        className,
      )}
    >
      {children}
    </div>
  );
}

const Content = ({ children = 'Content' }: { children?: string }) => (
  <div className="grid flex-1 place-items-center p-3">
    <span className="grid size-full place-items-center rounded-lg border border-dashed border-primary-400 bg-white text-center text-cap font-bold text-primary-700">
      {children}
    </span>
  </div>
);

const FabDot = ({ className }: { className: string }) => (
  <span
    className={cn(
      'absolute rounded-full bg-secondary-500 px-3 py-1 text-cap font-bold text-secondary-900',
      className,
    )}
  >
    FAB
  </span>
);

function Device({
  name,
  width,
  className,
  children,
}: {
  name: string;
  width: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      {children}
      <p className="mt-3 text-small font-bold">{name}</p>
      <p className="text-cap text-muted-foreground">{width}</p>
    </div>
  );
}

/** Where the menus, header, content and FAB sit on each screen size. */
export function LayoutAnatomy() {
  return (
    <div className="grid gap-6 sm:grid-cols-[10rem_minmax(0,1fr)] xl:grid-cols-[10rem_15rem_minmax(0,1fr)]">
      <Device name="Mobile" width="< 768 · ออกแบบที่ 390" className="max-sm:max-w-40">
        <Screen className="flex flex-col">
          <div className={cn(MENU, 'h-8')}>Top bar 56</div>
          <Content />
          <div className={cn(MENU, 'h-9')}>Tab bar 64</div>
          <FabDot className="right-4 bottom-13" />
        </Screen>
      </Device>
      <Device name="Tablet" width="768–1279 · ออกแบบที่ 834">
        <Screen className="flex">
          <div className={cn(MENU, 'w-12 text-center')}>Rail 88</div>
          <div className="flex flex-1 flex-col">
            <div className={cn(MENU, 'h-10 border-l border-primary-300')}>Header 72</div>
            <Content />
          </div>
          <FabDot className="right-5 bottom-5" />
        </Screen>
      </Device>
      <Device name="Desktop" width="≥ 1280 · ออกแบบที่ 1280" className="sm:col-span-2 xl:col-span-1">
        <Screen className="flex flex-col">
          <div className={cn(MENU, 'h-10')}>Top nav 72 · โลโก้ · เมนู · ค้นหา · แจ้งเตือน</div>
          <Content>Content กว้างสุด 1216</Content>
          <FabDot className="right-6 bottom-6" />
        </Screen>
      </Device>
    </div>
  );
}
