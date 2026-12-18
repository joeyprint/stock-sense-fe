'use client';

import { SlidersHorizontalIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Segmented } from '@/components/ui/Segmented';
import { Sheet } from '@/components/ui/Sheet';
import { useCandles } from '@/hooks/queries/useCandles';
import { useIndicators } from '@/hooks/queries/useIndicators';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { ChartRange, StockDetails } from '@/lib/api/stocks';
import {
  indicatorInfo,
  INDICATORS,
  shownIndicators,
  type IndicatorId,
} from '@/lib/indicatorCatalog';
import { CHART_RANGES } from '../chartRanges';
import { ChartCard } from '../components/ChartCard';
import { FullScreenTitle } from '../components/FullScreenTitle';
import { IndicatorPicker } from '../components/IndicatorPicker';
import { IndicatorHelpSheet } from './IndicatorHelpSheet';
import { indicatorLayers } from '../indicatorLayers';

const NOTHING_PICKED: unknown = [];

type StockChartProps = {
  symbol: string;
  stock: StockDetails | undefined;
  range: ChartRange;
  onRangeChange: (range: ChartRange) => void;
  /** What the chart shows, for screen readers. */
  summary: string;
};

/** The ranges, the chart with its indicators, full screen and the indicator picker. */
export function StockChart({ symbol, stock, range, onRangeChange, summary }: StockChartProps) {
  // Same query as the page's header: asked once.
  const candles = useCandles(symbol, range);
  // Sheet adds the history entry, so back closes full screen and stays on the stock.
  const fullScreen = useDisclosure();
  const [isPicking, setPicking] = useState(false);
  const help = useDisclosure();
  const [helpId, setHelpId] = useState<IndicatorId>();
  const router = useRouter();
  // Each open sheet added a history entry for back. Take them off first, so back from the lesson
  // lands on the stock with nothing open, rather than walking through sheets Next kept open.
  const readLesson = (href: string) => {
    const layers = 2 + (fullScreen.isOpen ? 1 : 0);
    window.addEventListener('popstate', () => setTimeout(() => router.push(href)), { once: true });
    window.history.go(-layers);
  };

  // The same picks on every stock, kept on this device. Stored by hand or by an older app: keep known ids only.
  const { value: stored, setValue: setPicked } = useLocalStorage(
    'stocksense:indicators',
    NOTHING_PICKED,
  );
  const picked = useMemo(
    () =>
      Array.isArray(stored)
        ? INDICATORS.map(({ id }) => id).filter((id) => stored.includes(id))
        : [],
    [stored],
  );
  const shown = shownIndicators(picked, range);
  const indicators = useIndicators(symbol, range, shown);
  // Only lines of the range on screen: the chart may still show the last range while this one loads.
  const data =
    indicators.data?.range === candles.data?.range && shown.length ? indicators.data : undefined;
  const layers = useMemo(() => data && indicatorLayers(data.indicators), [data]);
  // As on J8: the three EMAs count once, like the chips.
  const count = new Set(shown.map((id) => indicatorInfo(id).overlaySet ?? id)).size;

  // A function, not a component: a component made here would remount and drop the keyboard focus.
  const rangePicker = (className: string) => (
    <Segmented
      label="ช่วงเวลากราฟ"
      options={CHART_RANGES}
      value={range}
      onChange={(value) => onRangeChange(value as ChartRange)}
      className={className}
    />
  );
  const chart = {
    range,
    candles: candles.data,
    loading: candles.isPending || candles.isPlaceholderData,
    summary,
    indicators: layers,
    onRetry: () => void candles.refetch(),
  };
  const label = count ? `Indicator ${count} ตัว` : 'Indicator';

  return (
    <>
      {/* Six options only fit a 320px phone without their side padding. */}
      {rangePicker('max-xl:[&>button]:px-1 xl:w-105')}
      <ChartCard {...chart} onExpand={fullScreen.open} className="xl:order-last xl:col-span-2" />
      <Sheet
        variant="full"
        open={fullScreen.isOpen}
        onClose={fullScreen.close}
        title={<FullScreenTitle symbol={symbol} stock={stock} />}
        description={stock?.source.delayed && 'ล่าช้า 15 นาที'}
        // J8: in landscape the ranges move up into the header, to leave the height to the chart.
        actions={
          <>
            {rangePicker('hidden w-auto short:flex [&>button]:px-3')}
            <IconButton
              icon={<SlidersHorizontalIcon />}
              label={label}
              onClick={() => setPicking(true)}
            />
          </>
        }
      >
        <div className="flex h-full flex-col gap-2 pt-3">
          {rangePicker('mx-3 max-xl:[&>button]:px-1 short:hidden')}
          <ChartCard {...chart} isFullScreen className="h-auto min-h-0 flex-1" />
        </div>
      </Sheet>
      <IndicatorPicker
        open={isPicking}
        picked={picked}
        range={range}
        onApply={(ids: IndicatorId[]) => {
          setPicked(ids);
          setPicking(false);
        }}
        onClose={() => setPicking(false)}
        onHelp={(id) => {
          setHelpId(id);
          help.open();
        }}
      />
      {/* Over the picker: closing it goes back to the picks as they were. */}
      <IndicatorHelpSheet
        symbol={symbol}
        id={helpId}
        open={help.isOpen}
        onClose={help.close}
        onReadLesson={readLesson}
      />
      <Button
        variant="outlined"
        size="lg"
        icon={<SlidersHorizontalIcon />}
        aria-label={label}
        onClick={() => setPicking(true)}
        className="justify-self-end"
      >
        Indicator
        {count > 0 && (
          <span
            aria-hidden
            className="grid size-6 place-items-center rounded-full bg-primary-500 text-cap font-bold text-primary-900"
          >
            {count}
          </span>
        )}
      </Button>
    </>
  );
}
