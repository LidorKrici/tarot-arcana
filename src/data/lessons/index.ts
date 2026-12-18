import type { Lesson } from '../types';
import { beginnerLessons } from './beginner';
import { advancedLessons } from './advanced';

export const LESSONS: Lesson[] = [
  ...[...beginnerLessons].sort((a, b) => a.order - b.order),
  ...[...advancedLessons].sort((a, b) => a.order - b.order),
];

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function lessonsOf(track: Lesson['track']): Lesson[] {
  return LESSONS.filter((l) => l.track === track);
}

export function nextLesson(id: string): Lesson | undefined {
  const i = LESSONS.findIndex((l) => l.id === id);
  return i >= 0 ? LESSONS[i + 1] : undefined;
}
