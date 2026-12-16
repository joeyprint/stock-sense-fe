'use client';

import {
  ActivityIcon,
  ChartColumnIcon,
  CircleHelpIcon,
  GaugeIcon,
  TrendingUpIcon,
  WavesIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Sheet } from '@/components/ui/Sheet';
import type { ChartRange } from '@/lib/api/stocks';
import {
  INDICATOR_GROUPS,
  INDICATOR_PRESETS,
  INDICATORS,
  MAX_PANELS,
  whyUnavailable,
  type IndicatorGroupId,
  type IndicatorId,
} from '@/lib/indicatorCatalog';
import { cn } from '@/lib/utils';

const GROUP_ICONS: Record<IndicatorGroupId, typeof TrendingUpIcon> = {
  trend: TrendingUpIcon,
  strength: GaugeIcon,
  momentum: ActivityIcon,
  volatility: WavesIcon,
  volume: ChartColumnIcon,
};

type IndicatorPickerProps = {
  open: boolean;
  /** What the chart uses now; the sheet edits a copy until "ใช้". */
  picked: readonly IndicatorId[];
  range: ChartRange;
  onApply: (picked: IndicatorId[]) => void;
  onClose: () => void;
  /** The "?" next to each one. Without it there is no "?" (the help panel comes in F9). */
  onHelp?: (id: IndicatorId) => void;
};

/** J6 · 1 "เลือก Indicator": presets, then the 5 groups. Limits come from the catalog. */
export function IndicatorPicker({ open, onClose, ...props }: IndicatorPickerProps) {
  return (
    <Sheet open={open} onClose={onClose} title="เลือก Indicator" className="md:max-h-[90dvh]">
      {/* Mounted only while open, so each opening starts from what the chart uses. */}
      <PickerBody {...props} />
    </Sheet>
  );
}

function PickerBody({
  picked,
  range,
  onApply,
  onHelp,
}: Omit<IndicatorPickerProps, 'open' | 'onClose'>) {
  const [draft, setDraft] = useState<IndicatorId[]>([...picked]);
  const toggle = (id: IndicatorId, on: boolean) =>
    setDraft((ids) => (on ? [...ids, id] : ids.filter((x) => x !== id)));
  const isPreset = (ids: readonly IndicatorId[]) =>
    ids.length === draft.length && ids.every((id) => draft.includes(id));
  // 1H/1D offer one or none: one line for the range instead of the same reason under ten boxes.
  const offered = INDICATORS.filter((info) => info.ranges.includes(range));
  const notOnRange = INDICATORS.find((info) => !info.ranges.includes(range));
  const rangeNote =
    notOnRange && offered.length < INDICATORS.length / 2
      ? whyUnavailable(notOnRange.id, [], range)
      : null;

  return (
    <div className="flex flex-col gap-4">
      <section>
        <h3 className="mb-2 text-cap font-bold">ชุดตั้งต้น</h3>
        <div className="flex flex-wrap gap-2">
          {INDICATOR_PRESETS.map((preset) => {
            const on = isPreset(preset.ids);
            return (
              <Button
                key={preset.id}
                aria-pressed={on}
                variant={on ? 'contained' : 'outlined'}
                onClick={() => setDraft([...preset.ids])}
                className={cn('px-3', !on && 'border-gray-700 text-foreground')}
              >
                {preset.label}
              </Button>
            );
          })}
        </div>
      </section>

      {rangeNote && <p className="text-small text-muted-foreground">{rangeNote}</p>}

      {INDICATOR_GROUPS.map((group) => {
        const Icon = GROUP_ICONS[group.id];
        return (
          <section key={group.id}>
            <h3 className="mb-1 flex items-center gap-2 text-small font-bold text-primary-900">
              <Icon aria-hidden className="size-4.5 text-primary-600" />
              {group.label}
            </h3>
            <div className="grid grid-cols-2 gap-x-2">
              {INDICATORS.filter((info) => info.group === group.id).map((info) => {
                const checked = draft.includes(info.id);
                const reason = whyUnavailable(info.id, draft, range);
                // Under the box unless the range line above says it already (e.g. VWAP on 1Y).
                const note = info.ranges.includes(range)
                  ? reason
                  : !rangeNote && `ใช้ได้เฉพาะช่วง ${info.ranges.join(', ')}`;
                const reasonId = `why-${info.id}`;
                return (
                  <div key={info.id} className="min-w-0">
                    <div className="flex items-center gap-1">
                      <Checkbox
                        label={info.name}
                        checked={checked}
                        disabled={!!reason}
                        onChange={(on) => toggle(info.id, on)}
                        aria-describedby={note ? reasonId : undefined}
                        className="min-w-0 flex-1 text-small"
                      />
                      {onHelp && (
                        <button
                          type="button"
                          aria-label={`${info.name} คืออะไร`}
                          onClick={() => onHelp(info.id)}
                          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-primary-600 hover:bg-primary-50 focus-visible:outline-2 focus-visible:outline-primary-700"
                        >
                          <CircleHelpIcon aria-hidden className="size-4" />
                        </button>
                      )}
                    </div>
                    {note && (
                      <p id={reasonId} className="-mt-2 pb-1 pl-8 text-cap text-muted-foreground">
                        {note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Stays in view while the list scrolls. */}
      <footer className="sticky -bottom-4 -mx-4 flex items-center gap-3 border-t border-border bg-white px-4 py-3">
        <span className="flex-1 text-cap text-muted-foreground">
          แผงใต้กราฟได้สูงสุด {MAX_PANELS} แผง
        </span>
        <Button size="lg" onClick={() => onApply(draft)}>
          {draft.length ? `ใช้ ${draft.length} ตัว` : 'ไม่ใช้ Indicator'}
        </Button>
      </footer>
    </div>
  );
}
