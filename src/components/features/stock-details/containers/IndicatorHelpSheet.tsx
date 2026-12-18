'use client';

import { IndicatorHelp } from '@/components/features/learn/components/IndicatorHelp';
import { LESSON_CONTENT } from '@/components/features/learn/content';
import { HELP_SCALES } from '@/components/features/learn/helpScales';
import { Sheet } from '@/components/ui/Sheet';
import { useIndicators } from '@/hooks/queries/useIndicators';
import { INDICATOR_GROUPS, indicatorInfo, type IndicatorId } from '@/lib/indicatorCatalog';
import { LESSONS } from '@/lib/lessons';

const NONE: readonly IndicatorId[] = [];

type IndicatorHelpSheetProps = {
  symbol: string;
  /** Kept after closing, so the panel does not empty while it slides away. */
  id: IndicatorId | undefined;
  open: boolean;
  onClose: () => void;
  onReadLesson?: (href: string) => void;
};

/** The "?" of the indicator picker: a short version of the indicator's lesson, with today's value. */
export function IndicatorHelpSheet({
  symbol,
  id,
  open,
  onClose,
  onReadLesson,
}: IndicatorHelpSheetProps) {
  const info = id && indicatorInfo(id);
  const lesson = id && LESSONS.find(({ indicators }) => indicators.includes(id));
  const content = lesson && LESSON_CONTENT[lesson.slug];
  const scale = id && HELP_SCALES[id];
  // The scaled ones are daily: their value today is the same on any daily range, 1M is the cheapest.
  const values = useIndicators(symbol, '1M', open && scale && id ? [id] : NONE);
  const value = scale
    ? values.data?.indicators
        .find((series) => series.id === id)
        ?.lines.find((line) => line.name === scale.line)
        ?.points.findLast((point) => point.value !== null)?.value
    : undefined;

  return (
    <Sheet open={open} onClose={onClose} title={info ? info.name : ''}>
      {info && lesson && content && (
        <IndicatorHelp
          group={INDICATOR_GROUPS.find((group) => group.id === info.group)!.label}
          content={content}
          lessonSlug={lesson.slug}
          scale={scale}
          now={typeof value === 'number' ? { symbol, value } : undefined}
          onReadLesson={onReadLesson}
        />
      )}
    </Sheet>
  );
}
