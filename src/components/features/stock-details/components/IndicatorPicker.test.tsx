import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ChartRange } from '@/lib/api/stocks';
import type { IndicatorId } from '@/lib/indicatorCatalog';
import { IndicatorPicker } from './IndicatorPicker';

const setup = (picked: IndicatorId[] = [], range: ChartRange = '1Y') => {
  const onApply = jest.fn();
  render(
    <IndicatorPicker open picked={picked} range={range} onApply={onApply} onClose={jest.fn()} />,
  );
  return { user: userEvent.setup(), onApply };
};
const box = (name: string) => screen.getByRole('checkbox', { name });

it('starts from what the chart uses and applies the boxes ticked', async () => {
  const { user, onApply } = setup(['ema50']);
  expect(box('EMA 50')).toBeChecked();
  await user.click(box('RSI'));
  await user.click(box('EMA 50'));
  await user.click(screen.getByRole('button', { name: 'ใช้ 1 ตัว' }));
  expect(onApply).toHaveBeenCalledWith(['rsi14']);
});

it('ticks a preset, and shows it pressed while the boxes match it', async () => {
  const { user, onApply } = setup();
  const starter = screen.getByRole('button', { name: 'มือใหม่ / DCA' });
  expect(starter).toHaveAttribute('aria-pressed', 'false');
  await user.click(starter);
  expect(starter).toHaveAttribute('aria-pressed', 'true');
  expect(box('EMA 200')).toBeChecked();

  await user.click(box('RSI'));
  expect(starter).toHaveAttribute('aria-pressed', 'false');
  await user.click(screen.getByRole('button', { name: 'ใช้ 3 ตัว' }));
  expect(onApply).toHaveBeenCalledWith(['ema50', 'ema200', 'volumeAvg20']);
});

it('stops at two panels and says why', async () => {
  const { user } = setup(['rsi14', 'macd']);
  expect(box('ADX')).toBeDisabled();
  expect(box('ADX')).toHaveAccessibleDescription('แผงใต้กราฟได้สูงสุด 2 แผง');
  await user.click(box('MACD'));
  expect(box('ADX')).toBeEnabled();
});

it('on 1D offers only VWAP, with one line saying so, and keeps the rest for other ranges', async () => {
  const { user, onApply } = setup(['ema50'], '1D');
  expect(screen.getByText('ช่วง 1D ใช้ได้แค่ VWAP')).toBeInTheDocument();
  expect(box('EMA 50')).toBeDisabled();
  expect(box('EMA 50')).toBeChecked();
  await user.click(box('VWAP'));
  await user.click(screen.getByRole('button', { name: 'ใช้ 2 ตัว' }));
  expect(onApply).toHaveBeenCalledWith(['ema50', 'vwap']);
});

it('says under VWAP that it is for 1H and 1D on a daily range', () => {
  setup([], '1Y');
  expect(box('VWAP')).toBeDisabled();
  expect(box('VWAP')).toHaveAccessibleDescription('ใช้ได้เฉพาะช่วง 1H, 1D');
  expect(screen.queryByText(/ใช้ได้แค่/)).not.toBeInTheDocument();
});

it('can clear everything', async () => {
  const { user, onApply } = setup(['rsi14']);
  await user.click(box('RSI'));
  await user.click(screen.getByRole('button', { name: 'ไม่ใช้ Indicator' }));
  expect(onApply).toHaveBeenCalledWith([]);
});
