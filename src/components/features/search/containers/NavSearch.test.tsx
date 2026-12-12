import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { searchStocks } from '@/lib/api/stocks';
import { addToWatchlist } from '@/lib/api/watchlist';
import { renderWithQuery } from '@/test/renderWithQuery';
import { makeSearchPage, makeStock } from '@/test/stocks';
import { NavSearch } from './NavSearch';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush }) }));
jest.mock('@/lib/api/stocks', () => ({
  ...jest.requireActual('@/lib/api/stocks'),
  searchStocks: jest.fn(),
}));
jest.mock('@/lib/api/watchlist', () => ({ addToWatchlist: jest.fn() }));

beforeEach(() => {
  window.localStorage.clear();
  mockPush.mockClear();
  // jsdom has no layout, so it lacks checkVisibility.
  HTMLElement.prototype.checkVisibility = () => true;
  jest
    .mocked(searchStocks)
    .mockResolvedValue(makeSearchPage([makeStock('NVDA'), makeStock('NVO')]));
});

it('opens the first result with Enter, then remembers it for next time', async () => {
  const user = userEvent.setup();
  renderWithQuery(<NavSearch />);
  const box = screen.getByRole('combobox', { name: 'ค้นหาหุ้น' });
  await user.type(box, 'nv');
  await screen.findByRole('option', { name: /^NVDA/, selected: true });
  await user.keyboard('{Enter}');
  expect(mockPush).toHaveBeenCalledWith('/stocks/NVDA');
  expect(box).toHaveValue('');
  expect(box).not.toHaveFocus();

  await user.click(box);
  expect(screen.getByRole('button', { name: 'NVDA' })).toBeInTheDocument();
});

it('moves down one row per arrow key', async () => {
  const user = userEvent.setup();
  renderWithQuery(<NavSearch />);
  await user.type(screen.getByRole('combobox'), 'nv');
  await screen.findByRole('option', { name: /^NVDA/ });
  await user.keyboard('{ArrowDown}{Enter}');
  expect(mockPush).toHaveBeenCalledWith('/stocks/NVO');
});

it.each([
  { name: 'an English keyboard', key: '/' },
  { name: 'a Thai keyboard', key: 'ฝ' },
])('"/" focuses the box on $name', ({ key }) => {
  renderWithQuery(<NavSearch />);
  document.body.dispatchEvent(
    new KeyboardEvent('keydown', { key, code: 'Slash', bubbles: true, cancelable: true }),
  );
  expect(screen.getByRole('combobox')).toHaveFocus();
});

it('leaves "/" alone while the user types somewhere else', async () => {
  const user = userEvent.setup();
  renderWithQuery(
    <>
      <NavSearch />
      <input aria-label="โน้ต" />
    </>,
  );
  const note = screen.getByRole('textbox', { name: 'โน้ต' });
  await user.type(note, '1/2');
  expect(note).toHaveValue('1/2');
  expect(note).toHaveFocus();
});

it('stars a stock from the list without opening it or leaving the box', async () => {
  const user = userEvent.setup();
  renderWithQuery(<NavSearch />);
  const box = screen.getByRole('combobox');
  await user.type(box, 'nv');
  await user.click(await screen.findByRole('button', { name: 'เพิ่ม NVDA เข้า Watchlist' }));
  expect(addToWatchlist).toHaveBeenCalledWith('NVDA');
  expect(mockPush).not.toHaveBeenCalled();
  expect(box).toHaveFocus();
  expect(screen.getByRole('listbox')).toBeInTheDocument();
});
