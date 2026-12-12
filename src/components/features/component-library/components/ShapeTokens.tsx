const RADII = [
  { radiusClass: 'rounded-sm', size: '4px' },
  { radiusClass: 'rounded-md', size: '8px' },
  { radiusClass: 'rounded-lg', size: '12px' },
  { radiusClass: 'rounded-xl', size: '16px' },
  { radiusClass: 'rounded-2xl', size: '24px' },
  { radiusClass: 'rounded-full', size: 'full' },
];

const SHADOWS = [
  { shadowClass: 'shadow-card', use: 'การ์ดทั่วไป' },
  { shadowClass: 'shadow-raised', use: 'ปุ่มช่วงเวลาที่เลือก (Segmented)' },
  { shadowClass: 'shadow-fab', use: 'ปุ่มลอยถาม AI' },
  { shadowClass: 'shadow-float', use: 'การ์ดพอร์ต' },
  { shadowClass: 'shadow-sheet', use: 'Bottom sheet / Modal' },
];

// Hi-fi counts in 8dp units; Tailwind keeps its 4px unit, so the class number is double.
const SPACING = [
  { hifiName: 'space-0.5', pixels: 4, tailwindClasses: 'p-1 / gap-1' },
  { hifiName: 'space-1', pixels: 8, tailwindClasses: 'p-2 / gap-2' },
  { hifiName: 'space-1.5', pixels: 12, tailwindClasses: 'p-3 / gap-3' },
  { hifiName: 'space-2', pixels: 16, tailwindClasses: 'p-4 / gap-4' },
  { hifiName: 'space-3', pixels: 24, tailwindClasses: 'p-6 / gap-6' },
  { hifiName: 'space-4', pixels: 32, tailwindClasses: 'p-8 / gap-8' },
  { hifiName: 'space-5', pixels: 40, tailwindClasses: 'p-10 / gap-10' },
  { hifiName: 'space-6', pixels: 48, tailwindClasses: 'p-12 / gap-12' },
  { hifiName: 'space-8', pixels: 64, tailwindClasses: 'p-16 / gap-16' },
];

export function RadiusScale() {
  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
      {RADII.map(({ radiusClass, size }) => (
        <div key={radiusClass} className="text-center">
          <div
            className={`mx-auto size-16 border-2 border-primary-500 bg-primary-100 ${radiusClass}`}
          />
          <code className="mt-2 block text-cap font-bold">{radiusClass}</code>
          <span className="text-cap text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  );
}

export function ShadowScale() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {SHADOWS.map(({ shadowClass, use }) => (
        <div key={shadowClass} className={`rounded-xl bg-card p-6 ${shadowClass}`}>
          <code className="text-small font-bold">{shadowClass}</code>
          <p className="text-cap text-muted-foreground">{use}</p>
        </div>
      ))}
    </div>
  );
}

export function SpacingScale() {
  return (
    <ul className="space-y-2">
      {SPACING.map(({ hifiName, pixels, tailwindClasses }) => (
        <li
          key={hifiName}
          className="grid grid-cols-[88px_48px_minmax(0,1fr)] items-center gap-3 text-small sm:grid-cols-[120px_64px_160px_minmax(0,1fr)]"
        >
          <code className="font-bold">{hifiName}</code>
          <span className="text-muted-foreground">{pixels}px</span>
          <code className="col-span-3 text-cap text-muted-foreground sm:col-span-1 sm:text-small">
            {tailwindClasses}
          </code>
          <span
            className="hidden h-3 rounded-sm bg-primary-300 sm:block"
            style={{ width: pixels * 2 }}
          />
        </li>
      ))}
    </ul>
  );
}
