import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Autocomplete } from './Autocomplete';
import type { AutocompleteOption, SearchStatus } from './AutocompletePanel';

const INDICATORS: AutocompleteOption[] = [
  { value: 'rsi', label: 'RSI', description: 'Relative Strength Index' },
  { value: 'roc', label: 'ROC', description: 'Rate of Change' },
  { value: 'macd', label: 'MACD' },
];

function Harness({
  status = 'success',
  onSelect = jest.fn(),
}: {
  status?: SearchStatus;
  onSelect?: jest.Mock;
}) {
  const [value, setValue] = useState('');
  const results = INDICATORS.filter(
    (option) => value && option.label.toLowerCase().startsWith(value.toLowerCase()),
  );
  return (
    <Autocomplete
      label="ค้นหา Indicator"
      value={value}
      onValueChange={setValue}
      results={results}
      status={status}
      onSelect={onSelect}
      recent={['MACD']}
      emptyHint="ลองชื่อย่อ เช่น RSI"
    />
  );
}

it('shows recent searches while empty and fills the box from a chip', async () => {
  render(<Harness />);
  await userEvent.click(screen.getByRole('combobox', { name: 'ค้นหา Indicator' }));
  await userEvent.click(screen.getByRole('button', { name: 'MACD' }));
  expect(screen.getByRole('combobox')).toHaveValue('MACD');
});

it('picks a result with the arrow keys and Enter', async () => {
  const onSelect = jest.fn();
  render(<Harness onSelect={onSelect} />);
  const input = screen.getByRole('combobox');
  await userEvent.type(input, 'r');
  expect(input).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getAllByRole('option')).toHaveLength(2);
  await userEvent.keyboard('{ArrowDown}{ArrowDown}');
  expect(screen.getByRole('option', { name: 'ROC Rate of Change' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await userEvent.keyboard('{Enter}');
  expect(onSelect).toHaveBeenCalledWith(INDICATORS[1]);
  expect(input).toHaveAttribute('aria-expanded', 'false');
});

it('says when nothing matches and clears with the X button', async () => {
  render(<Harness />);
  const input = screen.getByRole('combobox');
  await userEvent.type(input, 'xyz');
  expect(screen.getByText('ไม่พบ "xyz"')).toBeInTheDocument();
  expect(screen.getByText('ลองชื่อย่อ เช่น RSI')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'ล้างคำค้น' }));
  expect(input).toHaveValue('');
  expect(input).toHaveFocus();
});

it('shows the loading state while results are on the way', async () => {
  render(<Harness status="loading" />);
  await userEvent.type(screen.getByRole('combobox'), 'r');
  expect(screen.getByLabelText('กำลังค้นหา')).toHaveAttribute('aria-busy', 'true');
});

it('closes the list on the first Esc without clearing the text', async () => {
  render(<Harness />);
  const input = screen.getByRole('combobox');
  await userEvent.type(input, 'r');
  // false = the browser's own "clear the search box" was cancelled.
  expect(fireEvent.keyDown(input, { key: 'Escape' })).toBe(false);
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  expect(fireEvent.keyDown(input, { key: 'Escape' })).toBe(true);
});
