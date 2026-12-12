import { DocSection, Pill } from '../Doc';
import type { ComponentDocData } from '../../docs/types';
import { Anatomy, DocTable, Stage, Tiles, Usage } from './DocBlocks';
import { Breadcrumb, DocTabs, PrevNext, Related } from './DocNav';

/** One component page, laid out like the Hi-fi "Docs · …" boards. Content comes from docs/*.tsx. */
export function ComponentDoc({ doc }: { doc: ComponentDocData }) {
  return (
    <>
      <header className="space-y-4">
        <Breadcrumb name={doc.name} />
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-h2 lg:text-h1">{doc.name}</h1>
          <Pill className="bg-success-50 text-success-800">พร้อมใช้</Pill>
        </div>
        <p className="max-w-2xl text-small text-muted-foreground lg:text-body">{doc.summary}</p>
        <DocTabs hasStates={!!doc.states} />
      </header>
      <section id="example" aria-label="ตัวอย่าง" className="scroll-mt-32 lg:scroll-mt-12">
        <Stage className="min-h-56">{doc.hero}</Stage>
      </section>
      <DocSection id="anatomy" title="Anatomy" note="ชิ้นส่วนของ component และ token ที่ใช้">
        <Anatomy {...doc.anatomy} />
      </DocSection>
      <DocSection id="variants" title="Variants">
        <Tiles tiles={doc.variants} className="sm:grid-cols-2 lg:grid-cols-3" />
      </DocSection>
      {doc.states && (
        <DocSection
          id="states"
          title="States"
          note="Hover และ Focus ในตัวอย่างถูกตรึงไว้ให้เห็น ของจริงลองชี้เมาส์หรือกด Tab ได้"
        >
          <Tiles
            tiles={doc.states}
            // Wide content (e.g. a list row) has only 2 states: give each half the width.
            className={
              doc.states.length <= 2
                ? 'md:grid-cols-2'
                : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
            }
          />
        </DocSection>
      )}
      <DocSection id="spec" title="สเปก & Token" note="ค่าจาก Hi-fi และ class Tailwind ที่ใช้จริงในโค้ด">
        <DocTable
          rows={doc.spec}
          columns={[
            { key: 'property', label: 'Property' },
            { key: 'value', label: 'ค่า' },
            { key: 'classes', label: 'class', code: true },
          ]}
        />
      </DocSection>
      <DocSection id="usage" title="การใช้งาน">
        <Usage items={doc.usage} />
      </DocSection>
      <DocSection id="a11y" title="Accessibility">
        <ul className="list-disc space-y-2 pl-5 text-small">
          {doc.a11y.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      </DocSection>
      <DocSection id="dev" title="สำหรับ Dev" note="Props ของ component ตอนเขียนโค้ด">
        <DocTable
          rows={doc.props}
          columns={[
            { key: 'name', label: 'Prop', code: true },
            { key: 'type', label: 'Type', code: true },
            { key: 'defaultValue', label: 'Default', code: true },
            { key: 'description', label: 'คำอธิบาย' },
          ]}
        />
        <pre className="mt-6 overflow-x-auto rounded-xl bg-primary-900 px-6 py-4 text-small text-primary-50">
          <code>{doc.code}</code>
        </pre>
      </DocSection>
      <DocSection id="related" title="Component ที่เกี่ยวข้อง">
        <Related names={doc.related} />
      </DocSection>
      <PrevNext prev={doc.prev} next={doc.next} />
    </>
  );
}
