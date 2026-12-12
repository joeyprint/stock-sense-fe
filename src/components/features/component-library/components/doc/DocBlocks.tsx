import { CheckIcon, XIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { ComponentDocData, DocTile } from '../../docs/types';

/** Gray canvas a live example sits on. */
export function Stage({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-center gap-3 rounded-xl border border-border bg-gray-50 p-6',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Tiles({ tiles, className }: { tiles: DocTile[]; className: string }) {
  return (
    <div className={cn('grid gap-4', className)}>
      {tiles.map(({ title, caption, preview }) => (
        <div key={title}>
          <Stage className="min-h-24 p-4">{preview}</Stage>
          <p className="mt-2 text-small font-bold">{title}</p>
          {caption && <p className="text-cap text-muted-foreground">{caption}</p>}
        </div>
      ))}
    </div>
  );
}

export function Anatomy({ preview, parts }: ComponentDocData['anatomy']) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:items-center">
      <Stage className="min-h-48">{preview}</Stage>
      <ol className="space-y-4">
        {parts.map(({ title, detail }, index) => (
          <li key={title} className="flex gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-500 text-cap font-bold text-primary-900">
              {index + 1}
            </span>
            <div>
              <p className="text-small font-bold">{title}</p>
              <p className="text-cap text-muted-foreground">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

type Column<Row> = { key: keyof Row & string; label: string; code?: boolean };

/** Plain table; the first column is the row key, `code` columns render as code pills. */
export function DocTable<Row extends Record<string, string>>({
  columns,
  rows,
}: {
  columns: Column<Row>[];
  rows: Row[];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[640px] text-left text-small">
        <thead>
          <tr className="border-b border-border bg-gray-50 text-cap font-bold text-muted-foreground">
            {columns.map(({ key, label }) => (
              <th key={key} className="px-3 py-2">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row[columns[0].key]}
              className="border-b border-border align-top last:border-0"
            >
              {columns.map(({ key, code }) => (
                <td key={key} className="px-3 py-3">
                  {code ? (
                    <code className="rounded-sm bg-gray-50 px-2 py-1 text-cap">{row[key]}</code>
                  ) : (
                    row[key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Usage({ items }: { items: ComponentDocData['usage'] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map(({ good, text, preview }) => (
        <div key={text}>
          <Stage
            className={cn(
              'min-h-32 border-t-4',
              good ? 'border-t-success-600' : 'border-t-error-600',
            )}
          >
            {preview}
          </Stage>
          <p className="mt-2 flex gap-2 text-small">
            {good ? (
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-success-700" aria-hidden />
            ) : (
              <XIcon className="mt-0.5 size-4 shrink-0 text-error-700" aria-hidden />
            )}
            <span>
              <b className={good ? 'text-success-700' : 'text-error-700'}>
                {good ? 'ควรทำ' : 'ไม่ควรทำ'}
              </b>
              <br />
              {text}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
