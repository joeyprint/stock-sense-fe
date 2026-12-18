import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getIndicators } from '@/lib/api/stocks';
import { renderWithQuery } from '@/test/renderWithQuery';
import { makeIndicators } from '@/test/stocks';
import { IndicatorHelpSheet } from './IndicatorHelpSheet';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/lib/api/stocks', () => ({ getIndicators: jest.fn() }));
const get = jest.mocked(getIndicators);

beforeEach(() => {
  get.mockReset();
  // RSI 58 today, as on the Hi-fi board.
  get.mockImplementation(async (_, range, ids) => {
    const data = makeIndicators('1M', [...ids]);
    data.indicators = data.indicators.map((series) => ({
      ...series,
      lines: [
        {
          name: 'rsi',
          points: [
            { time: 1, value: 40 },
            { time: 2, value: 58 },
            { time: 3, value: null },
          ],
        },
      ],
    }));
    return data;
  });
});

it('shows what RSI is, where it is today on its scale, and the full lesson', async () => {
  renderWithQuery(<IndicatorHelpSheet symbol="NVDA" id="rsi14" open onClose={() => {}} />);
  expect(screen.getByRole('dialog', { name: 'RSI' })).toBeInTheDocument();
  expect(screen.getByText('ร้อนเกินไปไหม')).toBeInTheDocument();
  expect((await screen.findByText('NVDA ตอนนี้ 58')).parentElement).toHaveTextContent(
    'NVDA ตอนนี้ 58 = กลางๆ ยังไม่ร้อน',
  );
  expect(screen.getByRole('link', { name: 'อ่านเต็ม' })).toHaveAttribute('href', '/learn/rsi');
  expect(get).toHaveBeenCalledWith('NVDA', '1M', ['rsi14'], expect.anything());
});

it('asks for nothing for an indicator without a scale, and opens its lesson', () => {
  renderWithQuery(<IndicatorHelpSheet symbol="NVDA" id="ema50" open onClose={() => {}} />);
  expect(screen.getByRole('dialog', { name: 'EMA 50' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'อ่านเต็ม' })).toHaveAttribute('href', '/learn/ema');
  expect(screen.queryByText(/ตอนนี้/)).not.toBeInTheDocument();
  expect(get).not.toHaveBeenCalled();
});

it('hands "อ่านเต็ม" to the page, so it can close its panels before leaving', async () => {
  const onReadLesson = jest.fn();
  renderWithQuery(
    <IndicatorHelpSheet
      symbol="NVDA"
      id="macd"
      open
      onClose={() => {}}
      onReadLesson={onReadLesson}
    />,
  );
  await userEvent.click(screen.getByRole('link', { name: 'อ่านเต็ม' }));
  expect(onReadLesson).toHaveBeenCalledWith('/learn/macd');
});
