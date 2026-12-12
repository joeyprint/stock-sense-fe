import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';
import { RadioGroup } from './RadioGroup';
import { Segmented } from './Segmented';
import { Switch } from './Switch';

it('checkbox toggles from its label and reports mixed', async () => {
  const onChange = jest.fn();
  const { rerender } = render(<Checkbox label="RSI" checked={false} onChange={onChange} />);
  await userEvent.click(screen.getByText('RSI'));
  expect(onChange).toHaveBeenCalledWith(true);
  rerender(<Checkbox label="ทั้งหมด" checked="mixed" />);
  expect(screen.getByRole('checkbox', { name: 'ทั้งหมด' })).toHaveAttribute('aria-checked', 'mixed');
});

it('radio group picks one option inside a named group', async () => {
  const onChange = jest.fn();
  const options = [
    { value: 'buy', label: 'ซื้อ' },
    { value: 'sell', label: 'ขาย' },
  ];
  render(<RadioGroup legend="ฝั่ง" options={options} defaultValue="buy" onChange={onChange} />);
  expect(screen.getByRole('group', { name: 'ฝั่ง' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('radio', { name: 'ขาย' }));
  expect(onChange).toHaveBeenCalledWith('sell');
  expect(screen.getByRole('radio', { name: 'ขาย' })).toBeChecked();
});

it('switch is a named switch that flips', async () => {
  const onChange = jest.fn();
  render(<Switch label="แจ้งเตือนราคา" onChange={onChange} />);
  await userEvent.click(screen.getByRole('switch', { name: 'แจ้งเตือนราคา' }));
  expect(onChange).toHaveBeenCalledWith(true);
});

it('segmented always keeps one option selected', async () => {
  const onChange = jest.fn();
  render(
    <Segmented
      label="ช่วงเวลา"
      options={['1D', '1W', '1M']}
      defaultValue="1M"
      onChange={onChange}
    />,
  );
  const selected = () => screen.getByRole('radio', { checked: true });
  await userEvent.click(screen.getByRole('radio', { name: '1W' }));
  expect(onChange).toHaveBeenCalledWith('1W');
  expect(selected()).toHaveTextContent('1W');
  await userEvent.click(screen.getByRole('radio', { name: '1W' }));
  expect(selected()).toHaveTextContent('1W');
});
