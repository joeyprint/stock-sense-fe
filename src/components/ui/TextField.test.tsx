import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectField } from './SelectField';
import { TextField } from './TextField';

it('ties the label and helper to the input', () => {
  render(<TextField label="จำนวนหุ้น" helper="ใส่ทศนิยมได้ 3 ตำแหน่ง" suffix="หุ้น" />);
  const input = screen.getByLabelText('จำนวนหุ้น');
  expect(input).toHaveAccessibleDescription('ใส่ทศนิยมได้ 3 ตำแหน่ง');
  expect(input).not.toHaveAttribute('aria-invalid');
  expect(screen.getByText('หุ้น')).toBeInTheDocument();
});

it('shows the error instead of the helper and marks the input invalid', () => {
  render(<TextField label="จำนวนหุ้น" helper="ใส่ทศนิยมได้ 3 ตำแหน่ง" error="ต้องมากกว่า 0" />);
  const input = screen.getByLabelText('จำนวนหุ้น');
  expect(input).toHaveAttribute('aria-invalid', 'true');
  expect(input).toHaveAccessibleDescription('ต้องมากกว่า 0');
  expect(screen.queryByText('ใส่ทศนิยมได้ 3 ตำแหน่ง')).not.toBeInTheDocument();
});

it('select opens the same dropdown rows and picks an option', async () => {
  const onChange = jest.fn();
  const options = [
    { value: 'buy', label: 'ซื้อ' },
    { value: 'sell', label: 'ขาย', description: 'ขายบางส่วนได้' },
  ];
  render(<SelectField label="ประเภท" options={options} defaultValue="buy" onChange={onChange} />);
  const trigger = screen.getByRole('combobox', { name: 'ประเภท' });
  expect(trigger).toHaveTextContent('ซื้อ');
  await userEvent.click(trigger);
  expect(screen.getAllByRole('option')).toHaveLength(2);
  await userEvent.click(screen.getByRole('option', { name: /ขาย/ }));
  expect(onChange).toHaveBeenCalledWith('sell');
  expect(trigger).toHaveTextContent('ขาย');
});
