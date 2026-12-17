import { useQuery } from '@tanstack/react-query';
import { getInsights } from '@/lib/api/insights';

export const INSIGHTS_KEY = ['insights'];

/** The Overview's AI insights: the first page, most important first. */
export function useInsights() {
  return useQuery({
    queryKey: INSIGHTS_KEY,
    queryFn: ({ signal }) => getInsights(1, signal),
  });
}
