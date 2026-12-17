import type { LessonContent } from '../lessonContent';
import { candlestick } from './candlestick';

/** Written lessons by slug; the others still show "เร็วๆ นี้". */
export const LESSON_CONTENT: Partial<Record<string, LessonContent>> = { candlestick };
