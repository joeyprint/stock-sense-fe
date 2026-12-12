import { render } from '@testing-library/react';
import { Skeleton } from './Skeleton';

it('is hidden from screen readers and shimmers unless motion is reduced', () => {
  const { container } = render(<Skeleton />);
  const bar = container.firstElementChild;
  expect(bar).toHaveAttribute('aria-hidden', 'true');
  expect(bar).toHaveClass('animate-shimmer', 'motion-reduce:animate-none');
});

it('draws a circle with width as both sides', () => {
  const { container } = render(<Skeleton variant="circle" width={36} />);
  expect(container.firstElementChild).toHaveClass('rounded-full');
  expect(container.firstElementChild).toHaveStyle({ width: '36px', height: '36px' });
});

it('stacks text lines with a shorter last line', () => {
  const { container } = render(<Skeleton lines={3} width="60%" />);
  const lines = container.firstElementChild!.children;
  expect(lines).toHaveLength(3);
  expect(lines[2]).toHaveClass('w-3/5');
  expect(lines[0]).not.toHaveClass('w-3/5');
});
