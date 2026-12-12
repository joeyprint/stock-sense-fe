import { ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { LIBRARY_ROOT } from '../catalogItem';
import { PaletteStrips } from './PaletteSwatches';
import { TypeScale } from './TypeScale';

function FoundationCard({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary-300"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-small font-bold">{title}</h3>
        <ChevronRightIcon className="size-4 text-muted-foreground" aria-hidden />
      </div>
      {children}
    </Link>
  );
}

const SPACES = [4, 8, 12, 16, 24, 32, 48];
const RADII = [
  { radiusClass: 'rounded-md', label: 8 },
  { radiusClass: 'rounded-lg', label: 12 },
  { radiusClass: 'rounded-xl', label: 16 },
  { radiusClass: 'rounded-2xl', label: 24 },
  { radiusClass: 'rounded-full', label: 'full' },
];

export function FoundationCards() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <FoundationCard title="Color" href={`${LIBRARY_ROOT}/color`}>
        <PaletteStrips />
      </FoundationCard>
      <FoundationCard title="Typography · Lato + Chakra Petch" href={`${LIBRARY_ROOT}/typography`}>
        <TypeScale compact />
      </FoundationCard>
      <div className="lg:col-span-2">
        <FoundationCard
          title="Spacing 8dp · Radius · Elevation"
          href={`${LIBRARY_ROOT}/typography`}
        >
          <div className="flex flex-wrap items-end gap-8">
            <div className="flex items-end gap-2">
              {SPACES.map((space) => (
                <div key={space} className="flex flex-col items-center gap-1">
                  <span
                    className="rounded-sm bg-primary-300"
                    style={{ width: space, height: space }}
                  />
                  <span className="text-cap text-muted-foreground">{space}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              {RADII.map(({ radiusClass, label }) => (
                <div key={radiusClass} className="flex flex-col items-center gap-1">
                  <span className={`size-10 border-2 border-primary-500 ${radiusClass}`} />
                  <span className="text-cap text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              {['shadow-card', 'shadow-fab', 'shadow-sheet'].map((shadowClass) => (
                <span
                  key={shadowClass}
                  className={`h-9 w-14 rounded-lg border border-border bg-white ${shadowClass}`}
                />
              ))}
            </div>
          </div>
        </FoundationCard>
      </div>
    </div>
  );
}
