import type { Metadata } from 'next';
import { Chakra_Petch, Lato } from 'next/font/google';
import { Toaster } from '@/components/ui/Toast';
import { QueryProvider } from '@/context/QueryProvider';
import '@/styles/globals.css';

// Hi-fi stack: Lato for English and numbers, Chakra Petch picks up the Thai glyphs Lato lacks.
const lato = Lato({ variable: '--font-lato', subsets: ['latin'], weight: ['400', '700', '900'] });
const chakra = Chakra_Petch({
  variable: '--font-chakra',
  subsets: ['thai'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: { default: 'StockSense', template: '%s · StockSense' },
  description: 'ติดตามหุ้นสหรัฐฯ และ Watchlist',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="th" className={`${lato.variable} ${chakra.variable} antialiased`}>
      <head>
        {/* Not metadata.manifest: Next adds use-credentials only on Vercel, and IAP blocks a manifest fetched without the cookie. */}
        <link rel="manifest" href="/site.webmanifest" crossOrigin="use-credentials" />
      </head>
      <body>
        <QueryProvider>{children}</QueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
