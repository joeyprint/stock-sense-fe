import { render, screen, within } from '@testing-library/react';
import type { StockInsight } from '@/lib/api/insights';
import { InsightDetailCard } from './InsightDetailCard';

const insight: StockInsight = {
  symbol: 'NVDA',
  asOfDate: '2026-12-16',
  createdAt: '2026-12-16T22:30:00Z',
  stale: false,
  signal: { score: -40, label: 'CAUTION', previousLabel: 'HOLD' },
  changePercent: 3.41,
  importance: 'HIGH',
  summary: 'ปิดบวกแต่แนวโน้มยังเป็นขาลง',
  points: ['ราคาอยู่ใต้ EMA 50', 'MACD ยังติดลบ'],
  news: [
    {
      headline: 'Nvidia faces probe',
      source: 'Reuters',
      url: 'https://example.com/a',
      publishedAt: '2026-12-16T13:00:00Z',
      why: 'ข่าวสอบสวนกดดันราคา',
      stance: 'SUPPORTS',
    },
    {
      headline: 'Odd link',
      source: 'X',
      url: 'javascript:alert(1)',
      publishedAt: '2026-12-16T13:00:00Z',
      why: 'ไม่มีผล',
      stance: 'NEUTRAL',
    },
  ],
};

it('shows the summary, the chart points and each news item with its side', () => {
  render(<InsightDetailCard insight={insight} />);
  const card = screen.getByRole('region', { name: 'AI Insight' });
  expect(within(card).getByText('ปิดบวกแต่แนวโน้มยังเป็นขาลง')).toBeInTheDocument();
  expect(within(card).getByText('MACD ยังติดลบ')).toBeInTheDocument();
  const link = within(card).getByRole('link', { name: 'Nvidia faces probe (เปิดแท็บใหม่)' });
  expect(link).toHaveAttribute('href', 'https://example.com/a');
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  expect(within(card).getByText('Reuters · 16 ธ.ค. 20:00 น.')).toBeInTheDocument();
  expect(within(card).getByText('หนุนสัญญาณ:', { exact: false })).toBeInTheDocument();
  // Not a web page: shown as text, never as a link.
  expect(within(card).getAllByRole('link')).toHaveLength(1);
  expect(within(card).getByText('Odd link')).toBeInTheDocument();
  expect(within(card).getByText(/ไม่ใช่คำแนะนำการลงทุน/)).toBeInTheDocument();
  expect(within(card).queryByText(/^ของวันที่/)).not.toBeInTheDocument();
});

it('marks an insight written for an older day', () => {
  render(<InsightDetailCard insight={{ ...insight, stale: true, news: [], points: [] }} />);
  expect(screen.getByText('ของวันที่ 16 ธ.ค. 2026')).toBeInTheDocument();
  expect(screen.queryByText('ข่าวที่เกี่ยวข้อง')).not.toBeInTheDocument();
  expect(screen.queryByText('จากกราฟ')).not.toBeInTheDocument();
});
