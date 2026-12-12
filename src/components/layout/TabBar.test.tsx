import { render, screen, within } from '@testing-library/react';
import { NAV_ITEMS } from './navItems';
import { TabBar } from './TabBar';

it('links every tab, in order, inside the main nav', () => {
  render(<TabBar items={NAV_ITEMS} active="/" />);
  const links = within(screen.getByRole('navigation', { name: 'เมนูหลัก' })).getAllByRole('link');
  expect(
    links.map((link) => ({ label: link.textContent, href: link.getAttribute('href') })),
  ).toEqual([
    { label: 'Overview', href: '/' },
    { label: 'ค้นหา', href: '/search' },
    { label: 'เรียนรู้', href: '/learn' },
    { label: 'พอร์ต', href: '/portfolio' },
  ]);
});

it('marks only the active tab as the current page', () => {
  render(<TabBar items={NAV_ITEMS} active="/search" />);
  expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent('ค้นหา');
});

it('marks nothing on a page outside the menu', () => {
  render(<TabBar items={NAV_ITEMS} />);
  expect(screen.queryByRole('link', { current: 'page' })).not.toBeInTheDocument();
});
