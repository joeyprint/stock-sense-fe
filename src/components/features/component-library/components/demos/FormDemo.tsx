'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Form } from '@/components/ui/form/Form';
import {
  FormCheckbox,
  FormRadioGroup,
  FormSegmented,
  FormSelectField,
  FormSwitch,
  FormTextField,
} from '@/components/ui/form/FormFields';

type TradeValues = {
  symbol: string;
  shares: string;
  price: string;
  side: string;
  date: string;
  account: string;
  range: string;
  alert: boolean;
  confirmed: boolean;
};

const DEFAULTS: TradeValues = {
  symbol: 'NVDA',
  shares: '',
  price: '',
  side: 'buy',
  date: '2026-12-12',
  account: 'main',
  range: '1M',
  alert: true,
  confirmed: false,
};

/** Example only: a trade-entry form wired with Form + Form*Field. Shows what onSubmit receives. */
export function FormDemo() {
  const form = useForm<TradeValues>({ defaultValues: DEFAULTS });
  const [submitted, setSubmitted] = useState<TradeValues>();
  // rules see every field's value type (string | boolean) here, so take unknown.
  const positive = (value: unknown) => Number(value) > 0 || 'ต้องมากกว่า 0';

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Form
        form={form}
        onSubmit={setSubmitted}
        className="grid gap-4 rounded-xl border border-border bg-card p-6 sm:grid-cols-2"
      >
        <FormTextField<TradeValues> name="symbol" label="หุ้น" rules={{ required: 'เลือกหุ้น' }} />
        <FormSelectField<TradeValues>
          name="account"
          label="พอร์ต"
          options={[
            { value: 'main', label: 'พอร์ตหลัก' },
            { value: 'retire', label: 'พอร์ตเกษียณ' },
          ]}
        />
        <FormTextField<TradeValues>
          name="shares"
          label="จำนวนหุ้น"
          inputMode="decimal"
          suffix="หุ้น"
          helper="ใส่ทศนิยมได้ 3 ตำแหน่ง"
          rules={{ required: 'กรอกจำนวนหุ้น', validate: positive }}
        />
        <FormTextField<TradeValues>
          name="price"
          label="ราคาต่อหุ้น"
          inputMode="decimal"
          suffix="USD"
          rules={{ required: 'กรอกราคา', validate: positive }}
        />
        <FormTextField<TradeValues> name="date" label="วันที่ซื้อ" type="date" />
        <FormRadioGroup<TradeValues>
          name="side"
          legend="ฝั่ง"
          options={[
            { value: 'buy', label: 'ซื้อ' },
            { value: 'sell', label: 'ขาย' },
          ]}
          className="flex flex-col"
        />
        <FormSegmented<TradeValues>
          name="range"
          label="ช่วงเวลากราฟ"
          options={['1D', '1W', '1M', '1Y']}
          className="sm:col-span-2"
        />
        <FormSwitch<TradeValues> name="alert" label="แจ้งเตือนเมื่อราคาถึงเป้า" />
        <FormCheckbox<TradeValues>
          name="confirmed"
          label="ตรวจสอบข้อมูลแล้ว"
          rules={{ required: true }}
        />
        <div className="flex gap-2 sm:col-span-2">
          <Button type="submit">บันทึกการซื้อ</Button>
          <Button type="button" variant="outlined" onClick={() => form.reset(DEFAULTS)}>
            ล้างฟอร์ม
          </Button>
        </div>
      </Form>
      <div>
        <p className="text-small font-bold">ค่าที่ onSubmit ได้รับ</p>
        <pre className="mt-2 overflow-x-auto rounded-xl bg-primary-900 p-4 text-cap text-primary-50">
          {submitted ? JSON.stringify(submitted, null, 2) : 'กดบันทึกเพื่อดูค่า (ลองปล่อยว่างเพื่อดู error)'}
        </pre>
      </div>
    </div>
  );
}
