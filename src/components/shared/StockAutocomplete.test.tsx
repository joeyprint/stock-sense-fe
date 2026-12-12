import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StockAutocomplete, type StockOption } from './StockAutocomplete';

const NVDA: StockOption = { symbol: 'NVDA', name: 'NVIDIA Corp.', exchange: 'NASDAQ' };

it('shows stocks as rows and hands back the picked stock', async () => {
  const onSelect = jest.fn();
  render(
    <StockAutocomplete
      value="NV"
      onValueChange={jest.fn()}
      results={[NVDA]}
      status="success"
      onSelect={onSelect}
    />,
  );
  await userEvent.click(screen.getByRole('combobox', { name: 'ค้นหาหุ้น' }));
  await userEvent.click(screen.getByRole('option', { name: 'NVDA NVIDIA Corp. · NASDAQ' }));
  expect(onSelect).toHaveBeenCalledWith(NVDA);
});

it('uses stock wording when nothing matches', async () => {
  render(
    <StockAutocomplete
      value="NVX"
      onValueChange={jest.fn()}
      results={[]}
      status="success"
      onSelect={jest.fn()}
    />,
  );
  await userEvent.click(screen.getByRole('combobox'));
  expect(screen.getByText('ลองพิมพ์ชื่อบริษัทหรือสัญลักษณ์ใหม่')).toBeInTheDocument();
});
