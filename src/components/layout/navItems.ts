import { BookOpenIcon, ChartPieIcon, HouseIcon, SearchIcon, type LucideIcon } from 'lucide-react';

export type NavItem = { label: string; href: string; icon: LucideIcon };

/** One menu for every screen size: only its place changes (Hi-fi rule), never names or order. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', href: '/', icon: HouseIcon },
  { label: 'ค้นหา', href: '/search', icon: SearchIcon },
  { label: 'เรียนรู้', href: '/learn', icon: BookOpenIcon },
  { label: 'พอร์ต', href: '/portfolio', icon: ChartPieIcon },
];

export const SEARCH_PAGE = '/search';
export const CHAT_PAGE = '/chat';

/** The top nav has a search box in place of the search page. */
export const TOP_NAV_ITEMS = NAV_ITEMS.filter(({ href }) => href !== SEARCH_PAGE);

/** Menu item a page belongs to: itself, the page it sits under, or Overview for a stock. */
export function activeHref(pathname: string) {
  if (pathname.startsWith('/stocks/')) return '/';
  return NAV_ITEMS.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`))?.href;
}
