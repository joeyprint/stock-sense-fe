import type { LessonContent } from '../lessonContent';
import { adx } from './adx';
import { candlestick } from './candlestick';
import { ema } from './ema';
import { supertrend } from './supertrend';

/** Written lessons by slug; the others still show "เร็วๆ นี้". */
export const LESSON_CONTENT: Partial<Record<string, LessonContent>> = {
  candlestick,
  ema,
  supertrend,
  adx,
};
