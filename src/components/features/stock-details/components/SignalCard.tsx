'use client';

import { CheckIcon, MinusIcon, TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { formatThaiDate } from '@/lib/format';
import {
  reasonTexts,
  SIGNAL_LABELS,
  type Signal,
  type SignalFrame,
  type SignalRating,
} from '@/lib/signals';
import { cn } from '@/lib/utils';

export const SIGNAL_TITLE = 'สัญญาณรวมและแนวโน้ม';

const FRAMES: Record<SignalFrame, string> = { daily: 'รายวัน', monthly: 'รายเดือน' };

// Tile colours of the Signal chip's kinds (J: Stock).
const TONES = {
  up: 'bg-up-bg text-up',
  hold: 'bg-warning-50 text-warning-800',
  dn: 'bg-dn-bg text-dn',
};

// An icon for each side, so the list reads without colour; the words are for screen readers.
const SIDES = {
  for: { icon: CheckIcon, className: 'text-up', words: 'หนุน' },
  against: { icon: TriangleAlertIcon, className: 'text-warning-700', words: 'ถ่วง' },
  none: { icon: MinusIcon, className: 'text-muted-foreground', words: 'ไม่นับคะแนน' },
};

const score = (value: number) => (value > 0 ? `+${value}` : value < 0 ? `−${-value}` : '0');

/** Daily and monthly ratings with the reasons of the one picked (daily first). */
export function SignalCard({ signal }: { signal: Signal }) {
  const [frame, setFrame] = useState<SignalFrame>('daily');
  const ratings: Record<SignalFrame, SignalRating | null> = signal;
  const shown = ratings[frame] ?? signal.daily;
  const shownFrame = ratings[frame] ? frame : 'daily';

  return (
    <Card asChild>
      <section aria-label={SIGNAL_TITLE} className="flex flex-col gap-3">
        <h2 className="text-body font-bold">{SIGNAL_TITLE}</h2>
        <div className="grid grid-cols-2 gap-3">
          {(['daily', 'monthly'] as const).map((key) => {
            const rating = ratings[key];
            const label = rating && SIGNAL_LABELS[rating.label];
            return (
              <button
                key={key}
                type="button"
                aria-pressed={shownFrame === key}
                // Under 50 weekly bars there is no monthly rating.
                disabled={!rating}
                onClick={() => setFrame(key)}
                className={cn(
                  'flex flex-col items-start rounded-xl p-3 text-left outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary-700',
                  label ? TONES[label.kind] : 'bg-gray-50 text-muted-foreground',
                  shownFrame === key && 'ring-2 ring-primary-700',
                  rating && 'cursor-pointer',
                )}
              >
                <span className="text-cap text-foreground">{FRAMES[key]}</span>
                <span className="text-body font-bold">{label ? label.text : '—'}</span>
                <span className="text-cap text-foreground tabular-nums">
                  {rating ? `คะแนน ${score(rating.score)}` : 'ประวัติยังสั้นเกินไป'}
                </span>
              </button>
            );
          })}
        </div>
        <h3 className="text-cap text-muted-foreground">เหตุผล{FRAMES[shownFrame]}</h3>
        <ul className="flex flex-col gap-2 text-small">
          {reasonTexts(shown, shownFrame).map(({ code, text, points }) => {
            const side = SIDES[points > 0 ? 'for' : points < 0 ? 'against' : 'none'];
            return (
              <li key={code} className="flex items-start gap-2">
                <side.icon aria-hidden className={cn('mt-0.5 size-4 shrink-0', side.className)} />
                <span>
                  <span className="sr-only">{side.words}: </span>
                  {text}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="text-cap text-muted-foreground">
          สัญญาณจากกราฟ ณ {formatThaiDate(signal.asOfDate)} · ไม่ใช่คำแนะนำการลงทุน
        </p>
      </section>
    </Card>
  );
}
