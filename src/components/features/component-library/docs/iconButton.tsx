import { BellIcon, PlusIcon, SparklesIcon, StarIcon, Trash2Icon, XIcon } from 'lucide-react';
import { Fab } from '@/components/ui/Fab';
import { IconButton } from '@/components/ui/IconButton';
import { iconButtonProps, iconButtonSpec } from './iconButtonSpec';
import type { ComponentDocData } from './types';

const bell = <IconButton icon={<BellIcon />} label="แจ้งเตือน" />;
const starOn = (
  <IconButton
    icon={<StarIcon className="fill-current" />}
    label="นำ NVDA ออกจาก Watchlist"
    pressed
  />
);
const askAi = <Fab icon={<SparklesIcon />}>ถาม AI</Fab>;

// Content of Hi-fi "Docs · Icon button & FAB".
export const iconButtonDoc: ComponentDocData = {
  name: 'Icon button & FAB',
  summary: 'ปุ่มไอคอนสำหรับการกระทำที่เข้าใจได้จากไอคอน และปุ่มลอย (FAB) สำหรับเปิดผู้ช่วย AI จากทุกหน้า',
  hero: (
    <>
      {bell}
      {starOn}
      <IconButton icon={<Trash2Icon />} label="ลบ" variant="danger" />
      {askAi}
    </>
  ),
  anatomy: {
    preview: askAi,
    parts: [
      { title: 'Container', detail: 'สูง 56 · มุมเต็ม · bg secondary-500' },
      { title: 'Icon', detail: 'spark 20px · secondary-900' },
      { title: 'Label', detail: '16px ตัวหนา · ซ่อนได้เมื่อเลื่อนลง' },
      { title: 'เงา', detail: '0 6 16 · secondary-900 35% (shadow-fab)' },
    ],
  },
  variants: [
    { title: 'Ghost', caption: 'ค่าเริ่มต้น ใน header', preview: bell },
    {
      title: 'Tonal',
      caption: 'ปุ่มปิด ปุ่มรอง',
      preview: <IconButton icon={<XIcon />} label="ปิด" variant="tonal" />,
    },
    {
      title: 'Toggle',
      caption: 'Watchlist ★ เปิด / ปิด',
      preview: (
        <>
          {starOn}
          <IconButton icon={<StarIcon />} label="เพิ่ม NVDA เข้า Watchlist" pressed={false} />
        </>
      ),
    },
    {
      title: 'Danger',
      caption: 'ลบ',
      preview: <IconButton icon={<Trash2Icon />} label="ลบ" variant="danger" />,
    },
    { title: 'FAB · Extended', caption: 'มือถือ / tablet / desktop', preview: askAi },
    {
      title: 'FAB · ย่อ',
      caption: 'ตอนเลื่อนหน้าลง',
      preview: (
        <Fab icon={<SparklesIcon />} extended={false}>
          ถาม AI
        </Fab>
      ),
    },
  ],
  states: [
    { title: 'Default', preview: bell },
    {
      title: 'Hover',
      caption: 'bg primary-50',
      preview: <IconButton icon={<BellIcon />} label="แจ้งเตือน" className="bg-primary-50" />,
    },
    {
      title: 'Focus',
      caption: 'วง 2px primary-700',
      preview: (
        <IconButton
          icon={<BellIcon />}
          label="แจ้งเตือน"
          className="outline-2 outline-offset-2 outline-primary-700"
        />
      ),
    },
    {
      title: 'Disabled',
      caption: 'gray-400',
      preview: <IconButton icon={<BellIcon />} label="แจ้งเตือน" disabled />,
    },
  ],
  spec: iconButtonSpec,
  usage: [
    { good: true, text: 'ใช้ FAB ปุ่มเดียวต่อหน้าจอ สำหรับเปิดผู้ช่วย AI เท่านั้น', preview: askAi },
    {
      good: false,
      text: 'ใช้ FAB กับการกระทำอื่น หรือวาง FAB หลายปุ่ม',
      preview: (
        <>
          <Fab icon={<SparklesIcon />} extended={false}>
            ถาม AI
          </Fab>
          <span className="grid size-14 place-items-center rounded-full bg-primary-500 text-primary-900 shadow-fab">
            <PlusIcon className="size-5" aria-hidden />
          </span>
        </>
      ),
    },
  ],
  a11y: [
    'ทุกปุ่มไอคอนต้องมี label ที่บอกการกระทำ (TypeScript บังคับ)',
    'Toggle ใช้ aria-pressed และเปลี่ยน label ตามสถานะ เช่น "เพิ่มเข้า" / "นำออกจาก Watchlist"',
    'FAB แบบย่อยังมีชื่อให้ screen reader อ่าน',
    'FAB ซ่อนเมื่อแผงแชทเปิดอยู่บน desktop',
  ],
  props: iconButtonProps,
  code: '<IconButton icon={<StarIcon />} label="เพิ่ม NVDA เข้า Watchlist" pressed={false} />\n<Fab icon={<SparklesIcon />} extended>ถาม AI</Fab>',
  related: ['Button', 'Tab bar'],
  prev: 'Button',
  next: 'Text field',
};
