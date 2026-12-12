import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert } from './Alert';

it.each([
  { severity: 'error' as const, role: 'alert' },
  { severity: 'warning' as const, role: 'status' },
  { severity: 'success' as const, role: 'status' },
  { severity: 'info' as const, role: 'status' },
])('$severity alert uses role $role', ({ severity, role }) => {
  render(
    <Alert severity={severity} title="หัวข้อ">
      รายละเอียด
    </Alert>,
  );
  expect(screen.getByRole(role)).toHaveTextContent('หัวข้อรายละเอียด');
});

it('picks colours from severity × variant (compound variants)', () => {
  render(<Alert severity="warning" variant="filled" title="RSI ใกล้โซนร้อน" />);
  expect(screen.getByRole('status')).toHaveClass('bg-warning-500', 'text-warning-900');
});

it('shows the close button only with onClose and calls it', async () => {
  const onClose = jest.fn();
  const { rerender } = render(<Alert title="ข้อมูลล่าช้า 15 นาที" />);
  expect(screen.queryByRole('button', { name: 'ปิดข้อความ' })).not.toBeInTheDocument();
  rerender(<Alert title="ข้อมูลล่าช้า 15 นาที" onClose={onClose} />);
  await userEvent.click(screen.getByRole('button', { name: 'ปิดข้อความ' }));
  expect(onClose).toHaveBeenCalledTimes(1);
});
