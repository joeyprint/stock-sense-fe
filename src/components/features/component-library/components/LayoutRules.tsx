import { Card } from '@/components/ui/Card';
import { LAYERS, LAYOUT_RULES, PAGE_COLUMNS } from '../docs/appLayout';

// Full class names so Tailwind can see them.
const SPAN = {
  4: 'col-span-4',
  6: 'col-span-6',
  8: 'col-span-8',
  12: 'col-span-12',
} as const;
const SCREENS = [
  { label: 'Mobile · 4', grid: 'grid-cols-4', span: () => SPAN[4] },
  {
    label: 'Tablet · 8',
    grid: 'grid-cols-8',
    span: (section: { tablet: 4 | 8 }) => SPAN[section.tablet],
  },
  {
    label: 'Desktop · 12',
    grid: 'grid-cols-12',
    span: (section: { desktop: 4 | 6 | 8 | 12 }) => SPAN[section.desktop],
  },
];

/** How many grid columns each section of a page takes. */
export function PageColumns() {
  return (
    <div className="space-y-8">
      {PAGE_COLUMNS.map(({ page, note, sections }) => (
        <div key={page}>
          <h3 className="text-small font-bold">
            {page}
            {note && <span className="ml-2 text-cap text-muted-foreground">{note}</span>}
          </h3>
          <div className="mt-2 grid gap-6 md:grid-cols-[1fr_2fr_3fr]">
            {SCREENS.map(({ label, grid, span }) => (
              <div key={label}>
                <p className="mb-1 text-cap text-muted-foreground">{label}</p>
                <div className={`grid gap-1 ${grid}`}>
                  {sections.map((section) => (
                    <span
                      key={section.name}
                      className={`truncate rounded-md bg-primary-100 px-2 py-1 text-center text-cap font-bold text-primary-800 ${span(section)}`}
                    >
                      {section.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function LayersAndRules() {
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <Card>
        <h3 className="mb-2 text-small font-bold">ลำดับชั้น (z-index)</h3>
        <ul>
          {LAYERS.map(({ zIndex, name, note }) => (
            <li
              key={zIndex}
              className="flex items-center gap-3 border-b border-border py-2 last:border-0"
            >
              <code className="w-9 shrink-0 rounded-sm bg-gray-50 py-1 text-center text-cap">
                {zIndex}
              </code>
              <div>
                <p className="text-small font-bold">{name}</p>
                <p className="text-cap text-muted-foreground">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h3 className="mb-2 text-small font-bold">กติกา layout</h3>
        <ul className="list-disc space-y-2 pl-5 text-small">
          {LAYOUT_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
