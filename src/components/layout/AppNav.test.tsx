import { render, screen } from '@testing-library/react';
import { NAV_ITEMS, TOP_NAV_ITEMS } from './navItems';
import { NavRail } from './NavRail';
import { TopNav } from './TopNav';

it.each([
  { name: 'NavRail', menu: <NavRail items={NAV_ITEMS} active="/portfolio" /> },
  { name: 'TopNav', menu: <TopNav items={TOP_NAV_ITEMS} active="/portfolio" /> },
])('$name marks the active page and links the logo home', ({ menu }) => {
  render(menu);
  expect(screen.getByRole('navigation', { name: 'เมนูหลัก' })).toBeInTheDocument();
  expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent('พอร์ต');
  expect(screen.getByRole('link', { name: 'StockSense หน้าแรก' })).toHaveAttribute('href', '/');
});

it('keeps the same names and order on desktop, with the search box in place of the search page', () => {
  render(<TopNav items={TOP_NAV_ITEMS} search={<input aria-label="ค้นหาหุ้น" />} />);
  expect(TOP_NAV_ITEMS.map(({ label }) => label)).toEqual(['Overview', 'เรียนรู้', 'พอร์ต']);
  expect(screen.queryByRole('link', { name: 'ค้นหา' })).not.toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'ค้นหาหุ้น' })).toBeInTheDocument();
});
