import { cn } from '@/lib/utils';
import { Logo } from './Logo';
import { SEARCH_PAGE, type NavItem } from './navItems';
import { NavTab } from './NavTab';

type NavRailProps = {
  items: NavItem[];
  active?: string;
  /** Opens search over the page instead of going to the search page. */
  onSearch?: () => void;
  className?: string;
};

/** Main menu on tablets (Hi-fi "Docs · Nav rail & Top nav"): 88px on the left. Same items as the tab bar. */
export function NavRail({ items, active, onSearch, className }: NavRailProps) {
  return (
    <nav
      aria-label="เมนูหลัก"
      className={cn(
        'flex w-22 shrink-0 flex-col items-center gap-2 border-r border-border bg-white py-4',
        className,
      )}
    >
      <div className="mb-4">
        <Logo />
      </div>
      {items.map((item) => (
        <NavTab
          key={item.href}
          item={item}
          active={item.href === active}
          onNavigate={(event) => {
            if (item.href !== SEARCH_PAGE || !onSearch) return;
            event.preventDefault();
            onSearch();
          }}
          className="min-h-16 w-18 gap-1"
          pillClassName="h-8 w-14 [&_svg]:size-5.5"
        />
      ))}
    </nav>
  );
}
