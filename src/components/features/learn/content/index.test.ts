import { LESSON_ORDER } from '@/lib/lessons';
import { LESSON_CONTENT } from '.';

it('has the text of every lesson, and nothing for a lesson that does not exist', () => {
  expect(Object.keys(LESSON_CONTENT).sort()).toEqual(LESSON_ORDER.map(({ slug }) => slug).sort());
});
