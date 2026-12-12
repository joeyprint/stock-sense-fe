import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NAV_ITEMS } from '@/components/layout/navItems';
import { NavRail } from '@/components/layout/NavRail';
import { SearchLink } from '@/components/layout/SearchLink';
import { renderWithQuery } from '@/test/renderWithQuery';
import { SearchModalProvider, useSearchModal } from './SearchModal';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));

function Rail() {
  return <NavRail items={NAV_ITEMS} onSearch={useSearchModal().openSearch} />;
}

it.each([
  { name: 'the search box in the header', opener: <SearchLink />, label: 'ค้นหาหุ้นหรือ ETF' },
  { name: 'the rail', opener: <Rail />, label: 'ค้นหา' },
])('opens from $name with the box focused, and gives focus back', async ({ opener, label }) => {
  const user = userEvent.setup();
  renderWithQuery(<SearchModalProvider>{opener}</SearchModalProvider>);
  const link = screen.getByRole('link', { name: label });
  expect(link).toHaveAttribute('href', '/search');
  await user.click(link);
  expect(screen.getByRole('dialog', { name: 'ค้นหาหุ้นหรือ ETF' })).toBeInTheDocument();
  expect(screen.getByRole('searchbox', { name: 'ค้นหาหุ้น' })).toHaveFocus();

  await user.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(link).toHaveFocus();
});
