import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChatLauncher } from './ChatLauncher';
import { NotificationsPopover } from './NotificationsPopover';

const setDesktop = (matches: boolean) => {
  window.matchMedia = jest.fn().mockReturnValue({ matches });
};
// Keeps jsdom from trying to navigate when a link is clicked.
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ onClick, ...props }: React.ComponentProps<'a'>) => (
    <a
      {...props}
      onClick={(event) => {
        onClick?.(event);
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
  setDesktop(true);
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
  setDesktop(true);
  const user = userEvent.setup();
  const { rerender } = render(<ChatLauncher pathname="/" />);
  await user.click(screen.getByRole('button', { name: 'ถาม AI' }));
  rerender(<ChatLauncher pathname="/stocks/NVDA" />);
  expect(screen.getByRole('complementary')).toBeInTheDocument();
  rerender(<ChatLauncher pathname="/chat" />);
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
});

it('opens the chat as a sheet on smaller screens, with a link to the full page', async () => {
  setDesktop(false);
  const user = userEvent.setup();
  render(<ChatLauncher pathname="/" />);
  await user.click(screen.getByRole('button', { name: 'ถาม AI' }));
  expect(screen.getByRole('dialog', { name: 'ผู้ช่วย AI' })).toBeInTheDocument();

  const pageLink = screen.getByRole('link', { name: 'เปิดเต็มหน้า' });
  expect(pageLink).toHaveAttribute('href', '/chat');
  await user.click(pageLink);
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});
