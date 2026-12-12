'use client';

import { Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Fab } from '@/components/ui/Fab';
import { IconButton } from '@/components/ui/IconButton';
import { Sheet } from '@/components/ui/Sheet';

const CHAT_PAGE = '/chat';
const PAGES_WITHOUT_FAB = [CHAT_PAGE, '/search'];

/**
 * "ถาม AI" button and the chat it opens over the page: a 400px side panel on desktop that stays
 * open while browsing, a Sheet below 1280px. /chat is the same chat as a full page.
 */
export function ChatLauncher({ pathname }: { pathname: string }) {
  // Picked on click, so the server never has to guess the screen size.
  const [chat, setChat] = useState<'closed' | 'panel' | 'sheet'>('closed');
  const fabRef = useRef<HTMLButtonElement>(null);
  const close = () => setChat('closed');
  const panelOpen = chat === 'panel' && pathname !== CHAT_PAGE;
  return (
    <>
      {!PAGES_WITHOUT_FAB.includes(pathname) && (
        <Fab
          ref={fabRef}
          icon={<Sparkles aria-hidden />}
          onClick={() => setChat(window.matchMedia('(width >= 80rem)').matches ? 'panel' : 'sheet')}
          className={`fixed right-4 bottom-[calc(var(--tab-bar-height)+1rem)] z-20 md:right-6 md:bottom-6 xl:right-8 xl:bottom-8 ${panelOpen ? 'xl:hidden' : ''}`}
        >
          ถาม AI
        </Fab>
      )}
      <Sheet open={chat === 'sheet'} title="ผู้ช่วย AI" onClose={close}>
        <ChatSoon onOpenPage={close} />
      </Sheet>
      {panelOpen && (
        // AppLayout makes room for data-chat-panel. 73px: the top nav with its border.
        <aside
          data-chat-panel
          aria-label="ผู้ช่วย AI"
          className="fixed top-[73px] right-0 bottom-0 z-10 hidden w-100 flex-col border-l border-border bg-white xl:flex"
        >
          <header className="flex h-14 shrink-0 items-center justify-between border-b border-border pr-2 pl-4">
            <h2 className="flex items-center gap-3 text-body font-bold">
              <span className="grid size-10 place-items-center rounded-lg bg-secondary-50 text-secondary-500">
                <Sparkles className="size-5" aria-hidden />
              </span>
              ผู้ช่วย AI
            </h2>
            <IconButton
              autoFocus
              icon={<X />}
              label="ปิดแชท"
              onClick={() => {
                // The button is hidden while the panel is open: show it first, then focus it.
                flushSync(close);
                fabRef.current?.focus();
              }}
            />
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <ChatSoon onOpenPage={close} />
          </div>
        </aside>
      )}
    </>
  );
}

function ChatSoon({ onOpenPage }: { onOpenPage: () => void }) {
  return (
    <EmptyState
      illustration="soon"
      headingLevel={3}
      title="เร็วๆ นี้"
      description="ถาม AI เรื่องหุ้นได้ที่นี่"
      action={
        <Button asChild variant="outlined" size="lg">
          <Link href={CHAT_PAGE} onClick={onOpenPage}>
            เปิดเต็มหน้า
          </Link>
        </Button>
      }
    />
  );
}
