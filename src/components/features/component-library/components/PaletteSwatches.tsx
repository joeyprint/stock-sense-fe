export const PALETTES = [
  { name: 'primary', label: 'Primary', use: 'ฟ้า · โครงหน้า ปุ่มหลัก แท็บที่เลือก' },
  { name: 'secondary', label: 'Secondary', use: 'ส้มแอปริคอต · ทุกอย่างที่เป็น AI, ดาว Watchlist' },
  { name: 'success', label: 'Success', use: 'เขียวใบอ่อน · ราคาขึ้น สัญญาณเข้าเพิ่ม' },
  { name: 'warning', label: 'Warning', use: 'เหลืองน้ำผึ้ง · สัญญาณถือ/รอ' },
  { name: 'error', label: 'Error', use: 'แดงคอรัล · ราคาลง สัญญาณควรขาย' },
  { name: 'info', label: 'Info', use: 'ฟ้าคราม · ETF ใหม่ ข่าว ข้อมูลเสริม' },
  { name: 'gray', label: 'Gray', use: 'เทาโทนเย็น · พื้นหลัง เส้นขอบ' },
];
export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

/** Every palette step as a swatch; 500 (the main step) gets a dark outline. */
export function PaletteSwatches() {
  return (
    <div className="space-y-6">
      {PALETTES.map((palette) => (
        <div key={palette.name}>
          <div className="mb-2 flex flex-wrap items-baseline gap-x-3">
            <h3 className="text-body font-bold">{palette.label}</h3>
            <code className="text-cap text-muted-foreground">--color-{palette.name}-*</code>
            <span className="text-cap text-muted-foreground">{palette.use}</span>
          </div>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {STEPS.map((step) => (
              <div key={step}>
                <div
                  className={`h-12 rounded-md border ${step === 500 ? 'border-2 border-primary-900' : 'border-border'}`}
                  style={{ background: `var(--color-${palette.name}-${step})` }}
                />
                <p className="mt-1 text-cap font-bold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Compact strip per palette, for the overview card. */
export function PaletteStrips() {
  return (
    <div className="space-y-2">
      {PALETTES.map((palette) => (
        <div key={palette.name} className="flex items-center gap-3">
          <span className="w-20 text-small font-bold">{palette.label}</span>
          <div className="flex flex-1 overflow-hidden rounded-md">
            {STEPS.map((step) => (
              <span
                key={step}
                className="h-5 flex-1"
                style={{ background: `var(--color-${palette.name}-${step})` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
