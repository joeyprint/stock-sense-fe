import Link from 'next/link';

// Placeholder until F1 builds the Overview screen.
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col justify-center gap-2 px-4">
      <h1 className="text-h2">StockSense</h1>
      <p className="text-small text-muted-foreground">หน้า Overview จะมาใน F1</p>
      {process.env.NODE_ENV !== 'production' && (
        <Link
          href="/components-library"
          className="text-small font-bold text-primary-700 underline underline-offset-4"
        >
          Component library (local เท่านั้น)
        </Link>
      )}
    </main>
  );
}
