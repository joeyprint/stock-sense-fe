import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

export const metadata: Metadata = { title: 'Component library · StockSense' };

// Local-only reference of the design system. Production answers 404.
const PALETTES = [
  { name: 'primary', label: 'Primary', use: 'ฟ้า · โครงหน้า ปุ่มหลัก แท็บที่เลือก' },
  { name: 'secondary', label: 'Secondary', use: 'ส้มแอปริคอต · ทุกอย่างที่เป็น AI, ดาว Watchlist' },
  { name: 'success', label: 'Success', use: 'เขียวใบอ่อน · ราคาขึ้น สัญญาณเข้าเพิ่ม' },
  { name: 'warning', label: 'Warning', use: 'เหลืองน้ำผึ้ง · สัญญาณถือ/รอ' },
  { name: 'error', label: 'Error', use: 'แดงคอรัล · ราคาลง สัญญาณควรขาย' },
  { name: 'info', label: 'Info', use: 'ฟ้าคราม · ETF ใหม่ ข่าว ข้อมูลเสริม' },
  { name: 'gray', label: 'Gray', use: 'เทาโทนเย็น · พื้นหลัง เส้นขอบ' },
];
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

// [shadcn token, palette step, Hi-fi semantic name, where it shows]
const SEMANTIC = [
  ['background', 'gray-50', '--canvas', 'พื้นหลังหน้าจอ'],
  ['foreground', 'primary-900', '--text', 'ตัวหนังสือหลัก'],
  ['card', 'white', '--surface', 'การ์ด, sheet'],
  ['popover', 'white', '--surface', 'dropdown, popover, select'],
  ['primary', 'primary-500', '--brand', 'ปุ่มหลัก, แท็บที่เลือก'],
  ['primary-foreground', 'primary-900', '--on-brand', 'ตัวหนังสือบนปุ่มหลัก'],
  ['secondary', 'secondary-500', '--secondary', 'ปุ่มถาม AI, ดาว Watchlist'],
  ['secondary-foreground', 'secondary-900', '--on-secondary', 'ตัวหนังสือบนปุ่ม AI'],
  ['muted', 'gray-100', '–', 'skeleton, พื้นที่รอง'],
  ['muted-foreground', 'primary-700', '--text-muted', 'ตัวหนังสือรอง คำอธิบาย'],
  ['accent', 'primary-50', '–', 'hover ของแถวและเมนู'],
  ['destructive', 'error-700', '–', 'ปุ่มลบ, ข้อความ error'],
  ['border', 'gray-200', '--border', 'เส้นขอบ เส้นแบ่ง'],
  ['input', 'gray-200', '–', 'ขอบช่องกรอก'],
  ['ring', 'primary-500', '–', 'กรอบ focus'],
];

// Domain colours use the palette directly (decided 11 Dec 2026). Class strings stay literal so Tailwind sees them.
const DOMAIN: [string, string, ReactNode][] = [
  [
    'ราคาขึ้น (คู่กับ ▲ เสมอ)',
    'text-success-700',
    <span key="u" className="font-bold text-success-700">
      ▲ +1.82%
    </span>,
  ],
  [
    'ราคาลง (คู่กับ ▼ เสมอ)',
    'text-error-700',
    <span key="d" className="font-bold text-error-700">
      ▼ −0.69%
    </span>,
  ],
  [
    'แท่งเทียน / sparkline',
    'success-600 · error-600',
    <span key="c" className="flex gap-1">
      <i className="h-6 w-2 rounded-sm bg-success-600" />
      <i className="h-4 w-2 rounded-sm bg-error-600" />
    </span>,
  ],
  [
    'ป้ายเข้าเพิ่ม',
    'bg-success-50 text-success-700',
    <Pill key="b" className="bg-success-50 text-success-700">
      เข้าเพิ่ม
    </Pill>,
  ],
  [
    'ป้ายถือ',
    'bg-warning-50 text-warning-800',
    <Pill key="h" className="bg-warning-50 text-warning-800">
      ถือ
    </Pill>,
  ],
  [
    'ป้ายควรขาย',
    'bg-error-50 text-error-700',
    <Pill key="s" className="bg-error-50 text-error-700">
      ระวัง
    </Pill>,
  ],
  [
    'ป้าย AI',
    'bg-secondary-50 text-secondary-700',
    <Pill key="a" className="bg-secondary-50 text-secondary-700">
      AI
    </Pill>,
  ],
  [
    'ป้าย ETF ใหม่ / ข่าว',
    'bg-info-50 text-info-700',
    <Pill key="i" className="bg-info-50 text-info-700">
      ETF ใหม่
    </Pill>,
  ],
];

const TYPE = [
  ['text-h1', '32 / 40 · Black 900', '$12,400.75', 'ตัวเลขใหญ่ ชื่อหน้าบนจอคอม'],
  ['text-h2', '24 / 32 · Bold 700', 'Portfolio ของฉัน', 'ชื่อหน้า'],
  ['text-h3', '20 / 28 · Bold 700', 'สัญญาณรวมและแนวโน้ม', 'หัวการ์ด'],
  ['text-sub', '18 / 28 · Bold 700', 'NVDA · จังหวะดี ควรเข้าเพิ่ม', 'หัวข้อย่อย ชื่อหุ้นใน sheet'],
  ['text-body', '16 / 24 · Regular 400', 'ราคายืนเหนือ EMA 50 และ MACD ตัดขึ้น', 'เนื้อหาหลัก ช่องกรอก'],
  [
    'text-small',
    '14 / 20 · Regular 400',
    'ย่อแตะ EMA 50 รายสัปดาห์ RSI 41',
    'คำอธิบายในการ์ด ตาราง ปุ่มเล็ก',
  ],
  [
    'text-cap',
    '12 / 20 · Regular 400',
    'อัปเดต 05:10 น. · ไม่ใช่คำแนะนำการลงทุน',
    'หมายเหตุ เวลา ป้ายกำกับ',
  ],
];

const RADIUS = [
  ['rounded-sm', '4px'],
  ['rounded-md', '8px'],
  ['rounded-lg', '12px'],
  ['rounded-xl', '16px'],
  ['rounded-2xl', '24px'],
  ['rounded-full', 'full'],
];

const SHADOWS = [
  ['shadow-card', 'การ์ดทั่วไป'],
  ['shadow-raised', 'ปุ่มช่วงเวลาที่เลือก (Segmented)'],
  ['shadow-float', 'การ์ดพอร์ต, ปุ่มถาม AI'],
];

// Hi-fi counts in 8dp units; Tailwind keeps its 4px unit, so the class number is double.
const SPACING = [
  ['space-0.5', 4, 'p-1 / gap-1'],
  ['space-1', 8, 'p-2 / gap-2'],
  ['space-1.5', 12, 'p-3 / gap-3'],
  ['space-2', 16, 'p-4 / gap-4'],
  ['space-3', 24, 'p-6 / gap-6'],
  ['space-4', 32, 'p-8 / gap-8'],
  ['space-5', 40, 'p-10 / gap-10'],
  ['space-6', 48, 'p-12 / gap-12'],
  ['space-8', 64, 'p-16 / gap-16'],
] as const;

const SECTIONS = [
  ['colors', 'สี (palette)'],
  ['semantic', 'ชื่อตามหน้าที่'],
  ['domain', 'สีของหุ้น'],
  ['typography', 'ตัวอักษร'],
  ['radius', 'Radius'],
  ['shadow', 'เงา'],
  ['spacing', 'Spacing'],
];

export default function ComponentLibraryPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="sticky top-0 z-10 border-b border-border bg-card lg:h-dvh lg:border-r lg:border-b-0">
        <div className="px-4 pt-3 lg:px-6 lg:pt-8">
          <p className="text-sub">StockSense</p>
          <p className="text-cap text-muted-foreground">Component library · เปิดเฉพาะ local</p>
        </div>
        <nav
          aria-label="หมวด"
          className="flex gap-1 overflow-x-auto px-2 py-2 lg:mt-4 lg:flex-col lg:px-3"
        >
          {SECTIONS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="shrink-0 rounded-md px-3 py-2 text-small font-bold text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {label}
            </a>
          ))}
          <span className="shrink-0 px-3 py-2 text-small text-gray-500">คอมโพเนนต์ (F1)</span>
        </nav>
      </aside>

      <main className="mx-auto w-full max-w-[1120px] space-y-14 px-4 py-8 lg:px-10 lg:py-12">
        <header>
          <h1 className="text-h2 lg:text-h1">Design tokens</h1>
          <p className="mt-2 max-w-prose text-small text-muted-foreground">
            ค่าทั้งหมดมาจากบอร์ด Tokens และ Typography ใน Hi-fi · Tailwind ถูกรีเซ็ต ใช้ได้แค่ token ในหน้านี้ ·
            ต้นฉบับอยู่ที่ <code>src/styles/globals.css</code>
          </p>
        </header>

        <Section
          id="colors"
          title="สี: 7 ชุด × 50–900"
          note="ขั้น 500 คือสีหลัก · ตัวหนังสือบน 500 ใช้ 900 · ตัวหนังสือบนพื้นขาวใช้ 700 · class: bg-primary-500, text-success-700 …"
        >
          <div className="space-y-6">
            {PALETTES.map((p) => (
              <div key={p.name}>
                <div className="mb-2 flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-body font-bold">{p.label}</h3>
                  <code className="text-cap text-muted-foreground">--color-{p.name}-*</code>
                  <span className="text-cap text-muted-foreground">{p.use}</span>
                </div>
                <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                  {STEPS.map((s) => (
                    <div key={s}>
                      <div
                        className={`h-12 rounded-md border ${s === 500 ? 'border-2 border-primary-900' : 'border-border'}`}
                        style={{ background: `var(--color-${p.name}-${s})` }}
                      />
                      <p className="mt-1 text-cap font-bold">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="semantic"
          title="ชื่อตามหน้าที่ (ที่ shadcn ใช้)"
          note="คอมโพเนนต์ของ shadcn อ่านชื่อพวกนี้ เช่น Button ใช้ bg-primary · ทุกชื่อชี้ไปที่ palette ด้านบน แก้ที่ :root ใน globals.css ที่เดียว"
        >
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="hidden grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)] gap-4 border-b border-border px-4 py-2 text-cap font-bold text-muted-foreground md:grid">
              <span>class</span>
              <span>ชี้ไปที่</span>
              <span>ชื่อใน Hi-fi</span>
              <span>ใช้ที่</span>
            </div>
            <ul>
              {SEMANTIC.map(([token, step, hifi, use]) => (
                <li
                  key={token}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-b border-border px-4 py-3 last:border-0 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)] md:gap-4"
                >
                  <code className="col-span-2 text-small font-bold md:col-span-1">
                    {token.endsWith('foreground') ? `text-${token}` : `bg-${token}`}
                  </code>
                  <span className="flex items-center gap-2 text-small">
                    <span
                      className="size-5 shrink-0 rounded-sm border border-border"
                      style={{ background: `var(--color-${step})` }}
                    />
                    {step}
                  </span>
                  <span className="text-cap text-muted-foreground md:text-small">{hifi}</span>
                  <span className="col-span-2 text-small text-muted-foreground md:col-span-1">
                    {use}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section
          id="domain"
          title="สีของหุ้น: ใช้ palette ตรง"
          note="ราคาขึ้น/ลง แท่งเทียน และป้ายสัญญาณไม่มีชื่อแยก ใช้ class ของ palette ตามนี้ · ป้าย: พื้น 50 + ตัวหนังสือ 700"
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {DOMAIN.map(([label, cls, sample]) => (
              <li
                key={label}
                className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-4 py-3 shadow-card"
              >
                <div className="min-w-0">
                  <p className="text-small font-bold">{label}</p>
                  <code className="text-cap text-muted-foreground">{cls}</code>
                </div>
                {sample}
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="typography"
          title="ตัวอักษร: 7 ระดับ"
          note="Lato (อังกฤษ ตัวเลข) + Chakra Petch (ไทย) · line-height ลงตัวกับ grid 4/8"
        >
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {TYPE.map(([cls, spec, sample, use]) => (
              <li
                key={cls}
                className="grid gap-1 px-4 py-4 md:grid-cols-[180px_minmax(0,1fr)] md:items-center md:gap-6"
              >
                <div>
                  <code className="text-small font-bold">{cls}</code>
                  <p className="text-cap text-muted-foreground">{spec}</p>
                </div>
                <div className="min-w-0">
                  <p className={`${cls} truncate`}>{sample}</p>
                  <p className="text-cap text-muted-foreground">{use}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="radius"
          title="Radius"
          note="ปุ่มและช่องกรอก lg (12) · การ์ด xl (16) · ปุ่มช่วงเวลา md (8) · ป้าย full · หมายเหตุ: ชื่อตรงกับ Hi-fi ไม่ใช่ค่าเดิมของ Tailwind (Tailwind lg = 8px) และไม่มี xs / 3xl / 4xl ถ้าคอมโพเนนต์จาก shadcn ใช้ชื่อพวกนั้น ให้เปลี่ยนเป็นชุดนี้"
        >
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
            {RADIUS.map(([cls, px]) => (
              <div key={cls} className="text-center">
                <div
                  className={`mx-auto size-16 border-2 border-primary-500 bg-primary-100 ${cls}`}
                />
                <code className="mt-2 block text-cap font-bold">{cls}</code>
                <span className="text-cap text-muted-foreground">{px}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="shadow" title="เงา">
          <div className="grid gap-4 sm:grid-cols-3">
            {SHADOWS.map(([cls, use]) => (
              <div key={cls} className={`rounded-xl bg-card p-6 ${cls}`}>
                <code className="text-small font-bold">{cls}</code>
                <p className="text-cap text-muted-foreground">{use}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="spacing"
          title="Spacing: 8dp grid"
          note="Hi-fi นับเป็นหน่วย 8 · Tailwind ใช้หน่วย 4 (shadcn ต้องใช้แบบนี้) เลขใน class จึงเป็น 2 เท่า · ใช้ 4 และ 12 ได้เฉพาะของชิ้นเล็กในคอมโพเนนต์"
        >
          <ul className="space-y-2">
            {SPACING.map(([hifi, px, tw]) => (
              <li
                key={hifi}
                className="grid grid-cols-[88px_48px_minmax(0,1fr)] items-center gap-3 text-small sm:grid-cols-[120px_64px_160px_minmax(0,1fr)]"
              >
                <code className="font-bold">{hifi}</code>
                <span className="text-muted-foreground">{px}px</span>
                <code className="col-span-3 text-cap text-muted-foreground sm:col-span-1 sm:text-small">
                  {tw}
                </code>
                <span
                  className="hidden h-3 rounded-sm bg-primary-300 sm:block"
                  style={{ width: px * 2 }}
                />
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </div>
  );
}

function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 lg:scroll-mt-12">
      <h2 id={`${id}-title`} className="text-h3">
        {title}
      </h2>
      {note && <p className="mt-1 mb-4 max-w-prose text-small text-muted-foreground">{note}</p>}
      {!note && <div className="mb-4" />}
      {children}
    </section>
  );
}

function Pill({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-1 text-cap font-bold ${className}`}
    >
      {children}
    </span>
  );
}
