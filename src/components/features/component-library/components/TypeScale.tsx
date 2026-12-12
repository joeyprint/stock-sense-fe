type TypeLevel = { textClass: string; spec: string; sample: string; use: string };

const TYPE_LEVELS: TypeLevel[] = [
  {
    textClass: 'text-h1',
    spec: '32 / 40 · Black 900',
    sample: '$12,400.75',
    use: 'ตัวเลขใหญ่ ชื่อหน้าบนจอคอม',
  },
  { textClass: 'text-h2', spec: '24 / 32 · Bold 700', sample: 'Portfolio ของฉัน', use: 'ชื่อหน้า' },
  { textClass: 'text-h3', spec: '20 / 28 · Bold 700', sample: 'สัญญาณรวมและแนวโน้ม', use: 'หัวการ์ด' },
  {
    textClass: 'text-sub',
    spec: '18 / 28 · Bold 700',
    sample: 'NVDA · จังหวะดี ควรเข้าเพิ่ม',
    use: 'หัวข้อย่อย ชื่อหุ้นใน sheet',
  },
  {
    textClass: 'text-body',
    spec: '16 / 24 · Regular 400',
    sample: 'ราคายืนเหนือ EMA 50 และ MACD ตัดขึ้น',
    use: 'เนื้อหาหลัก ช่องกรอก',
  },
  {
    textClass: 'text-small',
    spec: '14 / 20 · Regular 400',
    sample: 'ย่อแตะ EMA 50 รายสัปดาห์ RSI 41',
    use: 'คำอธิบายในการ์ด ตาราง ปุ่ม',
  },
  {
    textClass: 'text-cap',
    spec: '12 / 20 · Regular 400',
    sample: 'อัปเดต 05:10 น. · ไม่ใช่คำแนะนำการลงทุน',
    use: 'หมายเหตุ เวลา ป้ายกำกับ',
  },
];

/** The 7 type levels with a real sample each. `compact` = first five, for the overview card. */
export function TypeScale({ compact = false }: { compact?: boolean }) {
  const levels = compact ? TYPE_LEVELS.slice(0, 5) : TYPE_LEVELS;
  return (
    <ul
      className={
        compact ? 'space-y-1' : 'divide-y divide-border rounded-xl border border-border bg-card'
      }
    >
      {levels.map(({ textClass, spec, sample, use }) => (
        <li
          key={textClass}
          className={
            compact
              ? 'flex items-baseline gap-3'
              : 'grid gap-1 px-4 py-4 md:grid-cols-[180px_minmax(0,1fr)] md:items-center md:gap-6'
          }
        >
          <div className={compact ? 'w-20 shrink-0' : undefined}>
            <code className={compact ? 'text-cap text-muted-foreground' : 'text-small font-bold'}>
              {textClass}
            </code>
            {!compact && <p className="text-cap text-muted-foreground">{spec}</p>}
          </div>
          <div className="min-w-0">
            <p className={`${textClass} truncate`}>{sample}</p>
            {!compact && <p className="text-cap text-muted-foreground">{use}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
