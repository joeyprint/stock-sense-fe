import { ActivityIcon, EyeIcon, SparklesIcon } from 'lucide-react';

const STATS = [
  { value: '7', label: 'ชุดสี 50–900' },
  { value: '6', label: 'สีตามความหมาย' },
  { value: '20', label: 'Component' },
  { value: '3', label: 'Breakpoint' },
  { value: 'AA', label: 'Contrast ผ่าน WCAG' },
];

const PRINCIPLES = [
  { Icon: EyeIcon, title: 'อ่านง่ายสำหรับมือใหม่', text: 'ตัวเลขสำคัญตัวใหญ่ ศัพท์เทคนิคมีปุ่ม ? อธิบาย' },
  {
    Icon: ActivityIcon,
    title: 'สีมีความหมาย ไม่ใช้สีอย่างเดียว',
    text: 'ขึ้นลงใช้สีคู่กับ ▲▼ ทุกครั้ง คนตาบอดสีก็อ่านได้',
  },
  { Icon: SparklesIcon, title: 'AI โปร่งใส', text: 'ทุกคำแนะนำมีเหตุผลและบอกว่าไม่ใช่คำแนะนำการลงทุน' },
];

const RULES = [
  { title: 'ปุ่ม Contained', text: 'ใช้ 1 ปุ่มต่อหน้าจอ สำหรับการกระทำหลัก' },
  { title: 'สีเขียว / แดง', text: 'ใช้กับราคาขึ้นลงเท่านั้น ไม่ใช้ตกแต่ง' },
  { title: 'สีส้ม Secondary', text: 'สงวนไว้ให้ AI (FAB, ป้าย AI, การ์ดสรุป)' },
  { title: 'พื้นที่กด', text: 'อย่างน้อย 48×48 ทุก component' },
  { title: 'ตัวหนังสือ', text: 'บนพื้น 500 ใช้ 900 · บนพื้นขาวใช้ 700' },
  { title: 'Motion', text: 'ปิดเมื่อผู้ใช้ตั้ง Reduce motion' },
];

export function OverviewStats() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {STATS.map(({ value, label }) => (
        <li key={label} className="rounded-xl border border-border bg-card p-4 shadow-card">
          <p className="text-h3">{value}</p>
          <p className="text-cap text-muted-foreground">{label}</p>
        </li>
      ))}
    </ul>
  );
}

export function Principles() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {PRINCIPLES.map(({ Icon, title, text }) => (
        <li key={title}>
          <span className="grid size-10 place-items-center rounded-lg bg-primary-50 text-primary-700">
            <Icon className="size-5" aria-hidden />
          </span>
          <p className="mt-3 text-small font-bold">{title}</p>
          <p className="text-small text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function RulesToRemember() {
  return (
    <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
      {RULES.map(({ title, text }) => (
        <li key={title} className="border-l-2 border-primary-500 pl-3">
          <p className="text-small font-bold">{title}</p>
          <p className="text-small text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  );
}
