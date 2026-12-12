import { cn } from '@/lib/utils';
import type { NavItem } from './navItems';
import { NavTab } from './NavTab';

type TabBarProps = {
  /** 4 items, 5 at most. */
  items: NavItem[];
  /** href of the current tab. */
  active?: string;
  className?: string;
};

/** Main menu on mobile (Hi-fi "Docs · Tab bar"): 64px plus the phone's safe area. The app layout pins it. */
export function TabBar({ items, active, className }: TabBarProps) {
  return (
    <nav
      aria-label="เมนูหลัก"
      className={cn(
        'w-full border-t border-border bg-white px-2 pb-[env(safe-area-inset-bottom)]',
        className,
      )}
    >
      <div className="grid h-16 auto-cols-fr grid-flow-col">
        {items.map((item) => (
          <NavTab key={item.href} item={item} active={item.href === active} />
        ))}
      </div>
    </nav>
  );
}
