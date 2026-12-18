import { render } from '@testing-library/react';
import { Sparkline } from './Sparkline';

it('draws one point per price, highest price at the top', () => {
  const { container } = render(<Sparkline points={[10, 20, 15]} />);
  const path = container.querySelector('path')?.getAttribute('d');
  // x spreads 0 → 64; y: 20 is the top (2px pad), 10 the bottom (22 − 2).
  expect(path).toBe('M0.0 20.0 L32.0 2.0 L64.0 11.0');
  expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
});

it('leaves the rest of its places empty, so a line that grows over the day starts at the left', () => {
  const { container } = render(<Sparkline points={[10, 20, 15]} slots={5} />);
  // 5 places over 64px: 0, 16, 32 drawn, 48 and 64 still to come.
  expect(container.querySelector('path')).toHaveAttribute('d', 'M0.0 20.0 L16.0 2.0 L32.0 11.0');
});

it.each([
  { points: [10, 12], colour: 'text-chart-up' },
  { points: [12, 10], colour: 'text-chart-dn' },
  { points: [10, 10], colour: 'text-chart-up' },
])('colours $points by direction', ({ points, colour }) => {
  const { container } = render(<Sparkline points={points} />);
  expect(container.querySelector('svg')).toHaveClass(colour);
});

it('draws nothing without enough data', () => {
  const { container } = render(<Sparkline points={[10]} />);
  expect(container).toBeEmptyDOMElement();
});
