import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import { Form } from './Form';
import {
  FormCheckbox,
  FormRadioGroup,
  FormSegmented,
  FormSelectField,
  FormSwitch,
  FormTextField,
} from './FormFields';

type OrderValues = {
  shares: string;
  type: string;
  side: string;
  range: string;
  alert: boolean;
  confirmed: boolean;
};

function OrderForm({ onSubmit }: { onSubmit: (values: OrderValues) => void }) {
  const form = useForm<OrderValues>({
    defaultValues: {
      shares: '',
      type: 'stock',
      side: 'buy',
      range: '1M',
      alert: false,
      confirmed: false,
    },
  });
  return (
    <Form form={form} onSubmit={onSubmit}>
      <div>
        <FormTextField<OrderValues>
          name="shares"
          label="จำนวนหุ้น"
          rules={{ required: 'กรอกจำนวนหุ้น', min: { value: 0.001, message: 'ต้องมากกว่า 0' } }}
        />
      </div>
      <FormSelectField<OrderValues>
        name="type"
        label="ประเภท"
        options={[
          { value: 'stock', label: 'หุ้น' },
          { value: 'etf', label: 'ETF' },
        ]}
      />
      <FormRadioGroup<OrderValues>
        name="side"
        legend="ฝั่ง"
        options={[
          { value: 'buy', label: 'ซื้อ' },
          { value: 'sell', label: 'ขาย' },
        ]}
      />
      <FormSegmented<OrderValues> name="range" label="ช่วงเวลา" options={['1D', '1M', '1Y']} />
      <FormSwitch<OrderValues> name="alert" label="แจ้งเตือนราคา" />
      <FormCheckbox<OrderValues> name="confirmed" label="ยืนยันคำสั่ง" />
      <button type="submit">บันทึก</button>
    </Form>
  );
}

it('shows the rule message on the field and does not submit', async () => {
  const onSubmit = jest.fn();
  render(<OrderForm onSubmit={onSubmit} />);
  await userEvent.click(screen.getByRole('button', { name: 'บันทึก' }));
  const shares = screen.getByLabelText('จำนวนหุ้น');
  expect(shares).toHaveAttribute('aria-invalid', 'true');
  expect(shares).toHaveAccessibleDescription('กรอกจำนวนหุ้น');
  expect(shares).toHaveFocus();
  expect(onSubmit).not.toHaveBeenCalled();
});

it('collects every field type by name, even when nested', async () => {
  const onSubmit = jest.fn();
  render(<OrderForm onSubmit={onSubmit} />);
  await userEvent.type(screen.getByLabelText('จำนวนหุ้น'), '0.555');
  await userEvent.click(screen.getByRole('combobox', { name: 'ประเภท' }));
  await userEvent.click(screen.getByRole('option', { name: 'ETF' }));
  await userEvent.click(screen.getByRole('radio', { name: 'ขาย' }));
  await userEvent.click(screen.getByRole('radio', { name: '1Y' }));
  await userEvent.click(screen.getByRole('switch', { name: 'แจ้งเตือนราคา' }));
  await userEvent.click(screen.getByRole('checkbox', { name: 'ยืนยันคำสั่ง' }));
  await userEvent.click(screen.getByRole('button', { name: 'บันทึก' }));
  expect(onSubmit.mock.calls[0][0]).toEqual({
    shares: '0.555',
    type: 'etf',
    side: 'sell',
    range: '1Y',
    alert: true,
    confirmed: true,
  });
});
