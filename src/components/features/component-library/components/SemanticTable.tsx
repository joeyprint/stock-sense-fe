type SemanticToken = { token: string; step: string; hifiName: string; use: string };

const SEMANTIC_TOKENS: SemanticToken[] = [
  { token: 'background', step: 'gray-50', hifiName: '--canvas', use: 'พื้นหลังหน้าจอ' },
  { token: 'foreground', step: 'primary-900', hifiName: '--text', use: 'ตัวหนังสือหลัก' },
  { token: 'card', step: 'white', hifiName: '--surface', use: 'การ์ด, sheet' },
  { token: 'popover', step: 'white', hifiName: '--surface', use: 'dropdown, popover, select' },
  { token: 'primary', step: 'primary-500', hifiName: '--brand', use: 'ปุ่มหลัก, แท็บที่เลือก' },
  {
    token: 'primary-foreground',
    step: 'primary-900',
    hifiName: '--on-brand',
    use: 'ตัวหนังสือบนปุ่มหลัก',
  },
  {
    token: 'secondary',
    step: 'secondary-500',
    hifiName: '--secondary',
    use: 'ปุ่มถาม AI, ดาว Watchlist',
  },
  {
    token: 'secondary-foreground',
    step: 'secondary-900',
    hifiName: '--on-secondary',
    use: 'ตัวหนังสือบนปุ่ม AI',
  },
  { token: 'muted', step: 'gray-100', hifiName: '–', use: 'skeleton, พื้นที่รอง' },
  {
    token: 'muted-foreground',
    step: 'primary-700',
    hifiName: '--text-muted',
    use: 'ตัวหนังสือรอง คำอธิบาย',
  },
  { token: 'accent', step: 'primary-50', hifiName: '–', use: 'hover ของแถวและเมนู' },
  { token: 'destructive', step: 'error-700', hifiName: '–', use: 'ปุ่มลบ, ข้อความ error' },
  { token: 'border', step: 'gray-200', hifiName: '--border', use: 'เส้นขอบ เส้นแบ่ง' },
  { token: 'input', step: 'gray-200', hifiName: '–', use: 'ขอบช่องกรอก' },
  { token: 'ring', step: 'primary-500', hifiName: '–', use: 'กรอบ focus' },
];

const TABLE_COLUMNS =
  'md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)] md:gap-4';

/** Which palette step each shadcn semantic name points at. */
export function SemanticTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div
        className={`hidden border-b border-border px-4 py-2 text-cap font-bold text-muted-foreground md:grid ${TABLE_COLUMNS}`}
      >
        <span>class</span>
        <span>ชี้ไปที่</span>
        <span>ชื่อใน Hi-fi</span>
        <span>ใช้ที่</span>
      </div>
      <ul>
        {SEMANTIC_TOKENS.map(({ token, step, hifiName, use }) => (
          <li
            key={token}
            className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-b border-border px-4 py-3 last:border-0 ${TABLE_COLUMNS}`}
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
            <span className="text-cap text-muted-foreground md:text-small">{hifiName}</span>
            <span className="col-span-2 text-small text-muted-foreground md:col-span-1">{use}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
