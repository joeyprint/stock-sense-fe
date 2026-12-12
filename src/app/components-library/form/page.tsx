import { DocHeader, DocSection } from '@/components/features/component-library/components/Doc';
import { FormDemo } from '@/components/features/component-library/components/demos/FormDemo';

const USAGE = `const form = useForm<TradeValues>({ defaultValues });

<Form form={form} onSubmit={save}>
  <FormTextField<TradeValues> name="shares" label="จำนวนหุ้น"
    rules={{ required: 'กรอกจำนวนหุ้น' }} />
  <FormSwitch<TradeValues> name="alert" label="แจ้งเตือนราคา" />
</Form>`;

export default function FormPatternPage() {
  return (
    <>
      <DocHeader
        title="Form (react-hook-form)"
        summary="Form*Field = คอมโพเนนต์ base + name ต่อกับ <Form> ที่ใกล้ที่สุดเอง (ผ่าน context วางลึกแค่ไหนก็ได้) ได้ค่า, rules และข้อความ error ครบ"
      />
      <DocSection id="demo" title="ตัวอย่าง" note="ฟอร์มบันทึกการซื้อ · ข้อมูลสมมติ ไม่ได้ส่งไปที่ API">
        <FormDemo />
      </DocSection>
      <DocSection
        id="usage"
        title="วิธีใช้"
        note="useForm อยู่ใน container (คุม reset, setError จาก API ได้) · ช่อง native ใช้ register (ไม่ re-render ทุกตัวอักษร) · Checkbox, Switch, Radio, Segmented ใช้ useController"
      >
        <pre className="overflow-x-auto rounded-xl bg-primary-900 px-6 py-4 text-small text-primary-50">
          <code>{USAGE}</code>
        </pre>
      </DocSection>
    </>
  );
}
