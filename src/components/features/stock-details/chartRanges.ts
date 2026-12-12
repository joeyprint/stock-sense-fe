import type { ChartRange } from '@/lib/api/stocks';

export const CHART_RANGES: ChartRange[] = ['1H', '1D', '1M', '6M', '1Y', 'YTD'];

export const RANGE_LABELS: Record<ChartRange, string> = {
  '1H': '1 ชั่วโมง',
  '1D': '1 วัน',
  '1M': '1 เดือน',
  '6M': '6 เดือน',
  '1Y': '1 ปี',
  YTD: 'ตั้งแต่ต้นปี',
};
