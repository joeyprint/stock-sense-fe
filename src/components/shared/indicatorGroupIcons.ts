import { ActivityIcon, ChartColumnIcon, GaugeIcon, TrendingUpIcon, WavesIcon } from 'lucide-react';
import type { IndicatorGroupId } from '@/lib/indicatorCatalog';

/** One icon per indicator group, the same in the picker and on /learn (Hi-fi J6, Learn). */
export const GROUP_ICONS: Record<IndicatorGroupId, typeof TrendingUpIcon> = {
  trend: TrendingUpIcon,
  strength: GaugeIcon,
  momentum: ActivityIcon,
  volatility: WavesIcon,
  volume: ChartColumnIcon,
};
