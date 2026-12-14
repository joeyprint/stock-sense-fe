import { ExternalLinkIcon } from 'lucide-react';
import type { StockDetails } from '@/lib/api/stocks';
import { formatCompactCurrency, formatPrice, formatThaiDate } from '@/lib/format';
import { FactsCard, type Fact } from './FactsCard';

const TYPE_LABELS = { stock: 'หุ้น', etf: 'ETF', unknown: '—' };

/** What we know about the company. ETFs have no profile, so they get the general rows only. */
export function CompanyCard({ stock }: { stock: StockDetails }) {
  const { type, exchange, price, profile } = stock;
  const facts: Fact[] = [
    { label: 'ประเภท', value: TYPE_LABELS[type] },
    { label: 'ตลาด', value: exchange },
    {
      label: 'ราคาปิดก่อนหน้า',
      value: price?.previousClose == null ? '—' : formatPrice(price.previousClose),
    },
  ];
  if (profile?.industry) facts.push({ label: 'อุตสาหกรรม', value: profile.industry });
  if (profile?.marketCap) {
    facts.push({ label: 'มูลค่าตลาด', value: formatCompactCurrency(profile.marketCap) });
  }
  if (profile?.ipoDate) {
    facts.push({ label: 'เข้าตลาดเมื่อ', value: formatThaiDate(profile.ipoDate) });
  }
  // The address comes from another company's data: only open real web links.
  if (profile?.website && /^https?:\/\//.test(profile.website)) {
    facts.push({ label: 'เว็บไซต์', value: <WebsiteLink href={profile.website} /> });
  }
  return <FactsCard title={type === 'etf' ? 'ข้อมูลกองทุน' : 'ข้อมูลบริษัท'} facts={facts} />;
}

function WebsiteLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="tap-target inline-flex items-center gap-1 rounded-sm text-primary-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
    >
      {href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
      <ExternalLinkIcon className="size-3.5 shrink-0" aria-hidden />
      <span className="sr-only">(เปิดแท็บใหม่)</span>
    </a>
  );
}
