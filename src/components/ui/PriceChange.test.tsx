import { render, screen } from '@testing-library/react';
import { PriceChange } from './PriceChange';

const MINUS = '−';

it.each([
  {
    value: 2.14,
    shown: '+2.14%',
    icon: 'svg.lucide-triangle:not(.rotate-180)',
    spoken: 'ขึ้น 2.14 เปอร์เซ็นต์',
    colour: 'text-up',
  },
  {
    value: -0.69,
    shown: `${MINUS}0.69%`,
    icon: 'svg.lucide-triangle.rotate-180',
    spoken: 'ลง 0.69 เปอร์เซ็นต์',
    colour: 'text-dn',
  },
  {
    value: 0,
    shown: '0.00%',
    icon: 'svg.lucide-minus',
    spoken: 'ไม่เปลี่ยน 0.00 เปอร์เซ็นต์',
    colour: 'text-gray-600',
  },
])(
  'percent $value shows an icon with "$shown" and reads "$spoken"',
  ({ value, shown, icon, spoken, colour }) => {
    const { container } = render(<PriceChange value={value} />);
    const visible = screen.getByText(shown);
    expect(visible).toHaveAttribute('aria-hidden', 'true');
    expect(visible.querySelector(icon)).toBeInTheDocument();
    expect(screen.getByText(spoken)).toHaveClass('sr-only');
    expect(container.firstElementChild).toHaveClass(colour);
  },
);

it('shows dollars with the percent in brackets and a suffix', () => {
  render(<PriceChange value={-86.1} percent={-0.69} format="both" suffix="วันนี้" />);
  expect(screen.getByText(`${MINUS}$86.10 (${MINUS}0.69%)`)).toBeInTheDocument();
  expect(screen.getByText('ลง 86.10 ดอลลาร์ (0.69 เปอร์เซ็นต์)')).toBeInTheDocument();
  expect(screen.getByText('วันนี้')).toBeInTheDocument();
});

it('turns gray with a label when the market is closed but keeps the arrow', () => {
  const { container } = render(<PriceChange value={0.42} closed />);
  expect(container.firstElementChild).toHaveClass('text-gray-600');
  expect(screen.getByText('+0.42%').querySelector('svg.lucide-triangle')).toBeInTheDocument();
  expect(screen.getByText('ปิดแล้ว')).toHaveClass('text-gray-700');
});
