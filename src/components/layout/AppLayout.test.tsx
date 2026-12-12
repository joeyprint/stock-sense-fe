import { render, screen, within } from '@testing-library/react';
import { AppNav } from './AppNav';
import { activeHref } from './navItems';
import { Page } from './Page';

it.each([
  { path: '/', expected: '/' },
  { path: '/search', expected: '/search' },
  { path: '/learn/rsi', expected: '/learn' },
  { path: '/stocks/NVDA', expected: '/' },
  { path: '/searching', expected: undefined },
  { path: '/notifications', expected: undefined },
])('$path belongs to menu item $expected', ({ path, expected }) => {
  expect(activeHref(path)).toBe(expected);
});

// jsdom has no CSS, so all three menus are in the tree at once.
it('marks the current page in every menu', () => {
  render(<AppNav pathname="/learn" />);
  const menus = screen.getAllByRole('navigation', { name: 'เมนูหลัก' });
  expect(menus).toHaveLength(3);
  menus.forEach((menu) =>
    expect(within(menu).getByRole('link', { current: 'page' })).toHaveAttribute('href', '/learn'),
  );
});

it.each([
  { path: '/', shown: 1 },
  { path: '/chat', shown: 0 },
  { path: '/search', shown: 0 },
])('shows $shown "ถาม AI" button on $path', ({ path, shown }) => {
  render(<AppNav pathname={path} />);
  expect(screen.queryAllByRole('button', { name: 'ถาม AI' })).toHaveLength(shown);
});

it('shows the logo on menu pages and a back button on pages below them', () => {
  const { rerender } = render(<Page title="Portfolio ของฉัน">…</Page>);
  expect(screen.getByRole('link', { name: 'StockSense หน้าแรก' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'ย้อนกลับ' })).not.toBeInTheDocument();

  rerender(
    <Page title="NVDA" backHref="/">
      …
    </Page>,
  );
  expect(screen.getByRole('link', { name: 'ย้อนกลับ' })).toHaveAttribute('href', '/');
  expect(screen.queryByRole('link', { name: 'StockSense หน้าแรก' })).not.toBeInTheDocument();
});
