import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

it('defaults to contained primary md and handles clicks', async () => {
  const onClick = jest.fn();
  render(<Button onClick={onClick}>บันทึก</Button>);
  const button = screen.getByRole('button', { name: 'บันทึก' });
  expect(button).toHaveClass('bg-primary-500', 'text-primary-900', 'h-10');
  await userEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it.each([
  { variant: 'contained', color: 'error', classes: ['bg-error-500', 'text-error-900'] },
  {
    variant: 'outlined',
    color: 'success',
    classes: ['border-success-600', 'text-success-700', 'bg-white'],
  },
  { variant: 'text', color: 'info', classes: ['text-info-700', 'border-transparent'] },
] as const)('$variant + $color picks the compound classes', ({ variant, color, classes }) => {
  render(
    <Button variant={variant} color={color}>
      x
    </Button>,
  );
  expect(screen.getByRole('button')).toHaveClass(...classes);
});

it('loading shows a spinner, keeps its colour and ignores clicks', async () => {
  const onClick = jest.fn();
  render(
    <Button loading onClick={onClick}>
      กำลังบันทึก
    </Button>,
  );
  const button = screen.getByRole('button', { name: 'กำลังบันทึก' });
  expect(button).toHaveAttribute('aria-busy', 'true');
  expect(button).toHaveClass('bg-primary-500');
  expect(button.querySelector('svg')).toBeInTheDocument();
  button.click();
  expect(onClick).not.toHaveBeenCalled();
});

it('asChild renders the child element with button styles', () => {
  render(
    <Button asChild>
      <a href="/search">ค้นหาหุ้น</a>
    </Button>,
  );
  const link = screen.getByRole('link', { name: 'ค้นหาหุ้น' });
  expect(link).toHaveAttribute('href', '/search');
  expect(link).toHaveClass('bg-primary-500');
});

it('lets className override variant classes', () => {
  render(<Button className="h-12">x</Button>);
  expect(screen.getByRole('button')).toHaveClass('h-12');
  expect(screen.getByRole('button')).not.toHaveClass('h-10');
});

it('puts the icon before the label and swaps it for the spinner while loading', () => {
  const { rerender } = render(<Button icon={<svg data-testid="plus" />}>เพิ่มหุ้น</Button>);
  expect(screen.getByRole('button').firstChild).toBe(screen.getByTestId('plus'));
  rerender(
    <Button icon={<svg data-testid="plus" />} loading>
      เพิ่มหุ้น
    </Button>,
  );
  expect(screen.queryByTestId('plus')).not.toBeInTheDocument();
});
