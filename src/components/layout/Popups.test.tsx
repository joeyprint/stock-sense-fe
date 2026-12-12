import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type Link from 'next/link';
import { AppNav } from './AppNav';
import { ChatLauncher } from './ChatLauncher';
import { CloseChatLink } from './CloseChatLink';
import { NotificationsPopover } from './NotificationsPopover';

// Keeps jsdom from trying to navigate when a link is clicked.
const mockBack = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ back: mockBack }) }));
beforeEach(() => mockBack.mockClear());

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ onClick, onNavigate, ...props }: React.ComponentProps<typeof Link>) => (
    <a
      {...props}
      href={String(props.href)}
      onClick={(event) => {
        onClick?.(event);
        onNavigate?.({ preventDefault: () => {} });
        event.preventDefault();
      }}
    />
  ),
}));

it('opens the notifications under the bell and closes when going to the full list', async () => {
  const user = userEvent.setup();
  render(<NotificationsPopover />);
  await user.click(screen.getByRole('button', { name: 'แจ้งเตือน' }));
  expect(screen.getByRole('dialog', { name: 'แจ้งเตือน' })).toBeInTheDocument();

  const allLink = screen.getByRole('link', { name: 'ดูทั้งหมด' });
  expect(allLink).toHaveAttribute('href', '/notifications');
  await user.click(allLink);
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

it('opens the chat as a side panel on desktop and gives focus back on close', async () => {
  const user = userEvent.setup();
  render(<ChatLauncher pathname="/" />);
  await user.click(screen.getByRole('button', { name: 'ถาม AI' }));
  expect(screen.getByRole('complementary', { name: 'ผู้ช่วย AI' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'ปิดแชท' })).toHaveFocus();

  await user.click(screen.getByRole('button', { name: 'ปิดแชท' }));
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'ถาม AI' })).toHaveFocus();
});

it('keeps the panel open on other pages but not on the chat page itself', async () => {
  const user = userEvent.setup();
  const { rerender } = render(<ChatLauncher pathname="/" />);
  await user.click(screen.getByRole('button', { name: 'ถาม AI' }));
  rerender(<ChatLauncher pathname="/stocks/NVDA" />);
  expect(screen.getByRole('complementary')).toBeInTheDocument();
  rerender(<ChatLauncher pathname="/chat" />);
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
});

it('sends phones and tablets to the chat page, which has no menu or "ถาม AI" button there', () => {
  const { rerender } = render(<AppNav pathname="/stocks/NVDA" />);
  expect(screen.getByRole('link', { name: 'ถาม AI' })).toHaveAttribute('href', '/chat');

  rerender(<AppNav pathname="/chat" />);
  expect(screen.queryByRole('link', { name: 'ถาม AI' })).not.toBeInTheDocument();
  expect(screen.getAllByRole('navigation', { name: 'เมนูหลัก' })).toHaveLength(1);
});

it.each([
  { name: 'goes back to the page it was opened from', canGoBack: true, backCalls: 1 },
  { name: 'goes to Overview when the chat was opened directly', canGoBack: false, backCalls: 0 },
])('closing the chat page $name', async ({ canGoBack, backCalls }) => {
  Object.defineProperty(window, 'navigation', { value: { canGoBack }, configurable: true });
  const user = userEvent.setup();
  render(<CloseChatLink />);
  const closeLink = screen.getByRole('link', { name: 'ปิดแชท' });
  expect(closeLink).toHaveAttribute('href', '/');
  await user.click(closeLink);
  expect(mockBack).toHaveBeenCalledTimes(backCalls);
});
