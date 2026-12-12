import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Sheet } from './Sheet';

function TradeSheet({ dismissible }: { dismissible?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>บันทึกการซื้อขาย</button>
      <Sheet open={open} title="บันทึกการซื้อ" onClose={() => setOpen(false)} dismissible={dismissible}>
        <input aria-label="จำนวนหุ้น" />
      </Sheet>
    </>
  );
}

// Radix puts pointer-events: none on the page behind; the scrim itself still takes the click.
const setup = async (dismissible?: boolean) => {
  const user = userEvent.setup({ pointerEventsCheck: 0 });
  render(<TradeSheet dismissible={dismissible} />);
  await user.click(screen.getByRole('button', { name: 'บันทึกการซื้อขาย' }));
  return user;
};
const clickScrim = (user: ReturnType<typeof userEvent.setup>) =>
  user.click(screen.getByRole('dialog').previousElementSibling as HTMLElement);

it('opens as a modal dialog named by its title, with focus inside', async () => {
  await setup();
  const dialog = screen.getByRole('dialog', { name: 'บันทึกการซื้อ' });
  expect(dialog).toHaveAttribute('aria-modal', 'true');
  expect(dialog).toContainElement(document.activeElement as HTMLElement);
});

it.each([
  {
    name: 'Esc',
    close: (user: ReturnType<typeof userEvent.setup>) => user.keyboard('{Escape}'),
  },
  {
    name: 'the close button',
    close: (user: ReturnType<typeof userEvent.setup>) =>
      user.click(screen.getByRole('button', { name: 'ปิด' })),
  },
  { name: 'a tap on the scrim', close: clickScrim },
  { name: 'browser back', close: async () => void fireEvent.popState(window) },
])('closes with $name and gives focus back to the button that opened it', async ({ close }) => {
  const user = await setup();
  await close(user);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await waitFor(() => expect(screen.getByRole('button', { name: 'บันทึกการซื้อขาย' })).toHaveFocus());
});

it('stays open on a scrim tap when not dismissible, but Esc still closes it', async () => {
  const user = await setup(false);
  await clickScrim(user);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
