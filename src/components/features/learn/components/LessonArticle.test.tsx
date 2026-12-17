import { act, render, screen, within } from '@testing-library/react';
import { ClockIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { LessonArticle } from './LessonArticle';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));

// jsdom has no IntersectionObserver: keep the callback so a test can say which part is on screen.
let showPart: (id: string) => void = () => {};
beforeEach(() => {
  globalThis.IntersectionObserver = class {
    constructor(callback: IntersectionObserverCallback) {
      showPart = (id) =>
        callback(
          [
            {
              isIntersecting: true,
              target: document.getElementById(id)!,
            } as unknown as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver,
        );
    }
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

const content: LessonContent = {
  intro: 'สรุปบท',
  minutes: 2,
  look: {
    figure: <svg role="img" aria-label="ภาพ" />,
    legend: [{ mark: null, term: 'ตัวแท่ง', text: 'ช่วงเปิดถึงปิด' }],
  },
  read: [{ tone: 'up', tag: 'เขียวยาว', text: 'ขึ้นแรง' }],
  inApp: { tips: [{ icon: ClockIcon, text: 'ดูมุมขวาบน' }], tryStock: 'NVDA' },
  caution: ['แท่งเดียวบอกได้น้อย'],
};
const ema = { slug: 'ema', title: 'EMA / SMA', tagline: 'เส้นค่าเฉลี่ย', number: 1 };

it('shows the title and the four parts in order, each under its numbered heading', () => {
  render(
    <LessonArticle
      title="กราฟแท่งเทียนอ่านยังไง"
      badge="เริ่มที่นี่ · บทที่ 0"
      content={content}
      next={ema}
      others={[]}
    />,
  );
  expect(screen.getByRole('heading', { level: 1, name: 'กราฟแท่งเทียนอ่านยังไง' })).toBeInTheDocument();
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
  ).toEqual(['1ดูยังไง', '2อ่านยังไง', '3ในแอปนี้', '4ระวัง']);
  expect(screen.getByText('อ่านราว 2 นาที')).toBeInTheDocument();
  expect(within(screen.getByRole('region', { name: /ดูยังไง/ })).getByRole('term')).toHaveTextContent(
    'ตัวแท่ง',
  );
  expect(screen.getByRole('link', { name: /ลองดูกราฟ NVDA/ })).toHaveAttribute(
    'href',
    '/stocks/NVDA',
  );
  expect(screen.getByText('เนื้อหาเพื่อการเรียนรู้ ไม่ใช่คำแนะนำการลงทุน')).toBeInTheDocument();
});

it('links the lessons around it, and back to every lesson at either end', () => {
  render(<LessonArticle title="t" badge="b" content={content} next={ema} others={[ema]} />);
  const around = screen.getByRole('navigation', { name: 'บทก่อนหน้าและบทถัดไป' });
  const [first, second] = within(around).getAllByRole('link');
  expect(first).toHaveAttribute('href', '/learn');
  expect(first).toHaveTextContent('นี่คือบทแรก');
  expect(second).toHaveAttribute('href', '/learn/ema');
  expect(second).toHaveTextContent('บทถัดไป · บทที่ 1');
  const contents = screen.getByRole('navigation', { name: 'ในบทนี้' });
  expect(within(contents).getByRole('link', { name: 'ระวัง' })).toHaveAttribute(
    'href',
    '#part-caution',
  );
  expect(within(contents).getByRole('link', { name: 'EMA / SMA' })).toHaveAttribute(
    'href',
    '/learn/ema',
  );
});

it('highlights the part being read in the desktop contents', () => {
  render(<LessonArticle title="t" badge="b" content={content} others={[]} />);
  const contents = screen.getByRole('navigation', { name: 'ในบทนี้' });
  expect(within(contents).getByRole('link', { name: 'ดูยังไง' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  act(() => showPart('part-in-app'));
  expect(within(contents).getByRole('link', { name: 'ในแอปนี้' })).toHaveAttribute(
    'aria-current',
    'location',
  );
  expect(within(contents).getByRole('link', { name: 'ดูยังไง' })).not.toHaveAttribute('aria-current');
});
