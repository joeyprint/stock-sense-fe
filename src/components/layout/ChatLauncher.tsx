'use client';

import { SparklesIcon, XIcon } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Fab } from '@/components/ui/Fab';
import { IconButton } from '@/components/ui/IconButton';
import { useDisclosure } from '@/hooks/useDisclosure';
import { cn } from '@/lib/utils';
import { ChatHeader } from './ChatHeader';
import { CHAT_PAGE, SEARCH_PAGE } from './navItems';

const PAGES_WITHOUT_FAB = [CHAT_PAGE, SEARCH_PAGE];

/**
 * "ถาม AI" button (Hi-fi "App Layout"): goes to the full-screen chat page on phones and tablets,
 * opens a 400px side panel on desktop that stays open while browsing.
 */
export function ChatLauncher({ pathname }: { pathname: string }) {
  const { isOpen, open, close } = useDisclosure();
  const panelButtonRef = useRef<HTMLButtonElement>(null);
  const panelOpen = isOpen && pathname !== CHAT_PAGE;
  return (
    <>
      {!PAGES_WITHOUT_FAB.includes(pathname) && (
        <>
          <Fab
            asChild
            icon={null}
            className="fixed right-4 bottom-[calc(var(--tab-bar-height)+1rem)] z-20 md:right-6 md:bottom-6 xl:hidden"
          >
            <Link href={CHAT_PAGE}>
              <SparklesIcon aria-hidden />
              ถาม AI
            </Link>
          </Fab>
          <Fab
            ref={panelButtonRef}
            icon={<SparklesIcon aria-hidden />}
            onClick={open}
            className={cn('fixed right-8 bottom-8 z-20 hidden', !panelOpen && 'xl:inline-flex')}
          >
            ถาม AI
          </Fab>
        </>
      )}
      {panelOpen && (
        // AppLayout makes room for data-chat-panel. 73px: the top nav with its border.
        // z-9: under the top nav, whose search suggestions hang over this panel.
        <aside
          data-chat-panel
          aria-label="ผู้ช่วย AI"
          className="fixed top-[73px] right-0 bottom-0 z-9 hidden w-100 flex-col border-l border-border bg-white xl:flex"
        >
          <ChatHeader
            heading="h2"
            closeButton={
              <IconButton
                autoFocus
                icon={<XIcon />}
                label="ปิดแชท"
                onClick={() => {
                  // The button is hidden while the panel is open: show it first, then focus it.
                  flushSync(close);
                  panelButtonRef.current?.focus();
                }}
              />
            }
          />
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <EmptyState
              illustration="soon"
              headingLevel={3}
              title="เร็วๆ นี้"
              description="ถาม AI เรื่องหุ้นได้ที่นี่"
              action={
                <Button asChild variant="outlined" size="lg">
                  <Link href={CHAT_PAGE} onClick={close}>
                    เปิดเต็มหน้า
                  </Link>
                </Button>
              }
            />
          </div>
        </aside>
      )}
    </>
  );
}
