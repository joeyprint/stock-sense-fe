import { BUTTON_COLORS, Button } from '@/components/ui/Button';

const COLOR_USE: Record<(typeof BUTTON_COLORS)[number], string> = {
  primary: 'โครงหน้า ปุ่มหลัก',
  secondary: 'AI',
  success: 'ราคาขึ้น เข้าเพิ่ม',
  warning: 'ถือ / ระวัง',
  error: 'ราคาลง ควรขาย ลบ',
  info: 'ETF ใหม่ ข้อมูล',
};
const VARIANTS = ['contained', 'outlined', 'text'] as const;

const VARIANT_RULES = [
  {
    name: 'Contained',
    classes: [
      'bg {color}-500 · text {color}-900',
      'hover bg {color}-400',
      'disabled bg gray-100 · text gray-500',
    ],
    use: 'การกระทำหลักของหน้า ใช้ 1 ปุ่มต่อหน้าจอ',
  },
  {
    name: 'Outlined',
    classes: [
      'border {color}-600 · text {color}-700',
      'hover bg {color}-50',
      'disabled border gray-200 · text gray-500',
    ],
    use: 'การกระทำรอง วางคู่กับ Contained',
  },
  {
    name: 'Text',
    classes: ['text {color}-700 · ไม่มีกรอบ', 'hover bg {color}-50', 'disabled text gray-500'],
    use: 'ลิงก์ในการ์ด ดูทั้งหมด ยกเลิก',
  },
];

/** Hi-fi "Variant × Color": every variant in every colour, default and disabled (hover is live). */
export function ButtonMatrix() {
  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-border text-small">
              <th className="p-3" />
              {VARIANTS.map((variant) => (
                <th
                  key={variant}
                  colSpan={2}
                  className="border-l border-border p-3 font-bold capitalize"
                >
                  {variant}
                  <span className="block text-cap font-normal text-muted-foreground">
                    Default · Disabled
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BUTTON_COLORS.map((color) => (
              <tr key={color} className="border-b border-border last:border-0">
                <th scope="row" className="p-3 align-middle">
                  <span className="block text-small font-bold capitalize">{color}</span>
                  <span className="text-cap font-normal text-muted-foreground">
                    {COLOR_USE[color]}
                  </span>
                </th>
                {VARIANTS.flatMap((variant) => [
                  <td key={`${variant}-on`} className="border-l border-border p-3">
                    <Button variant={variant} color={color}>
                      บันทึก
                    </Button>
                  </td>,
                  <td key={`${variant}-off`} className="p-3">
                    <Button variant={variant} color={color} disabled>
                      บันทึก
                    </Button>
                  </td>,
                ])}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {VARIANT_RULES.map(({ name, classes, use }) => (
          <div key={name} className="rounded-xl border border-border bg-card p-4">
            <h3 className="text-sub">{name}</h3>
            <ul className="mt-2 space-y-2">
              {classes.map((line) => (
                <li key={line} className="rounded-md bg-gray-50 px-2 py-1">
                  <code className="text-cap">{line}</code>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-cap text-muted-foreground">{use}</p>
          </div>
        ))}
      </div>
    </>
  );
}
