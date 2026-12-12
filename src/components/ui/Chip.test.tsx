import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Chip, FilterChip, Signal } from './Chip';

it('picks colours from color × variant (compound variants)', () => {
  render(
    <Chip color="info" variant="outlined">
      ETF ใหม่
    </Chip>,
  );
  expect(screen.getByText('ETF ใหม่')).toHaveClass('border-info-600', 'text-info-700');
});

it.each([
  { kind: 'up' as const, label: 'เข้าเพิ่ม', colour: 'text-up' },
  { kind: 'hold' as const, label: 'ถือ', colour: 'text-warning-800' },
  { kind: 'dn' as const, label: 'ควรขาย', colour: 'text-dn' },
])('$kind signal shows an icon with its text', ({ kind, label, colour }) => {
  render(<Signal kind={kind}>{label}</Signal>);
  const signal = screen.getByText(label);
  expect(signal).toHaveClass(colour);
  expect(signal.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});

it('filter chip reports its state with aria-pressed', async () => {
  const onClick = jest.fn();
  const { rerender } = render(
    <FilterChip selected={false} onClick={onClick}>
      RSI
    </FilterChip>,
  );
  const chip = screen.getByRole('button', { name: 'RSI' });
  expect(chip).toHaveAttribute('aria-pressed', 'false');
  await userEvent.click(chip);
  expect(onClick).toHaveBeenCalledTimes(1);
  rerender(
    <FilterChip selected onClick={onClick}>
      RSI
    </FilterChip>,
  );
  expect(chip).toHaveAttribute('aria-pressed', 'true');
});
