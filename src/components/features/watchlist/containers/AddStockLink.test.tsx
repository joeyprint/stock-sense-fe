import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchModalProvider } from '@/components/features/search/containers/SearchModal';
import { renderWithQuery } from '@/test/renderWithQuery';
import { AddStockLink } from './AddStockLink';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));

it.each([
  { name: 'goes to the search page on phones', matches: false, dialogs: 0 },
  { name: 'opens search over the page from tablet up', matches: true, dialogs: 1 },
])('$name', async ({ matches, dialogs }) => {
  jest.spyOn(window, 'matchMedia').mockReturnValue({ matches } as MediaQueryList);
  renderWithQuery(
    <SearchModalProvider>
      <AddStockLink label="เพิ่มหุ้น" />
    </SearchModalProvider>,
  );
  const link = screen.getByRole('link', { name: 'เพิ่มหุ้น' });
  expect(link).toHaveAttribute('href', '/search');
  await userEvent.click(link);
  expect(screen.queryAllByRole('dialog')).toHaveLength(dialogs);
});
