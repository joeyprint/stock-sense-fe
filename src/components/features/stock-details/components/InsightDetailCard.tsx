import { CheckIcon, ExternalLinkIcon, MinusIcon, SparklesIcon, XIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Skeleton } from '@/components/ui/Skeleton';
import type { StockInsight } from '@/lib/api/insights';
import { formatThaiDate, formatThaiDateTime } from '@/lib/format';

export const INSIGHT_TITLE = 'AI Insight';

// Relative to the signal, which may be "ระวัง": in words and without green or red, so "หนุน" is not read as good news.
const STANCES = {
  SUPPORTS: { icon: CheckIcon, words: 'หนุนสัญญาณ' },
  AGAINST: { icon: XIcon, words: 'ค้านสัญญาณ' },
  NEUTRAL: { icon: MinusIcon, words: 'เป็นกลาง' },
};

// The links come from a news feed: only web pages, never javascript: or the like.
const isWebLink = (url: string) => /^https?:\/\//i.test(url);

function Heading() {
  return (
    <h2 className="flex items-center gap-2 text-body font-bold">
      <SparklesIcon aria-hidden className="size-4.5 text-secondary-500" />
      {INSIGHT_TITLE}
    </h2>
  );
}

/** Gemini's note on the stock: summary, chart points and news, each news item marked for or against the signal. */
export function InsightDetailCard({ insight }: { insight: StockInsight }) {
  const { summary, points, news, asOfDate, stale } = insight;
  return (
    <Card asChild>
      <section aria-label={INSIGHT_TITLE} className="flex flex-col gap-3">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <Heading />
          {stale && <Chip color="warning">ของวันที่ {formatThaiDate(asOfDate)}</Chip>}
        </header>
        <p className="text-small text-primary-800">{summary}</p>
        {points.length > 0 && (
          <>
            <h3 className="text-cap text-muted-foreground">จากกราฟ</h3>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-small">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </>
        )}
        {news.length > 0 && (
          <>
            <h3 className="text-cap text-muted-foreground">ข่าวที่เกี่ยวข้อง</h3>
            <ul className="flex flex-col divide-y divide-primary-100">
              {news.map(({ headline, source, url, publishedAt, why, stance }) => {
                const side = STANCES[stance];
                return (
                  <li key={url} className="flex flex-col gap-1 py-2.5 first:pt-0 last:pb-0">
                    {isWebLink(url) ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-small font-bold text-primary-800 underline-offset-4 hover:underline"
                      >
                        {headline}
                        <ExternalLinkIcon
                          aria-hidden
                          className="ml-1 inline size-3.5 align-baseline"
                        />
                        <span className="sr-only"> (เปิดแท็บใหม่)</span>
                      </a>
                    ) : (
                      <span className="text-small font-bold">{headline}</span>
                    )}
                    <span className="text-cap text-muted-foreground">
                      {source} · {formatThaiDateTime(publishedAt)}
                    </span>
                    <span className="flex items-start gap-2 text-small">
                      <side.icon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary-700" />
                      <span>
                        <span className="font-bold">{side.words}:</span> {why}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        <p className="text-cap text-muted-foreground">
          สรุปโดย AI จากสัญญาณ ณ {formatThaiDate(asOfDate)} · ไม่ใช่คำแนะนำการลงทุน
        </p>
      </section>
    </Card>
  );
}

/** The first view of the day can take up to 20 seconds while the AI writes. */
export function InsightDetailSkeleton() {
  return (
    <Card aria-busy className="flex flex-col gap-3">
      <Heading />
      <p role="status" className="text-small text-muted-foreground">
        AI กำลังสรุป อาจใช้เวลาสักครู่
      </p>
      <Skeleton lines={3} />
    </Card>
  );
}
