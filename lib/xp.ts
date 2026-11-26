import type { Progress } from "./progress";
import type { ReviewSummary } from "./reviews";

export const XP = {
  /** все шаги гайда в Figma отмечены */
  lesson: 50,
  /** за каждый верный ответ квиза с первой попытки */
  quizAnswer: 10,
  /** принятое задание: оценка × 10 */
  perScorePoint: 10,
  /** бонусная задача */
  bonus: 50,
} as const;

export const LEVELS = [
  { name: "Стажёр", min: 0 },
  { name: "Джун", min: 400 },
  { name: "Мидл", min: 1000 },
  { name: "Сеньор", min: 1800 },
  { name: "Арт-директор", min: 2600 },
] as const;

export interface LessonMeta {
  slug: string;
  module: number;
  title: string;
  steps: number;
  quiz: number;
}

export function isLessonRead(p: Progress, lesson: LessonMeta) {
  return (p.steps[lesson.slug]?.length ?? 0) >= lesson.steps;
}

export function quizFirstTryCorrect(p: Progress, slug: string) {
  const answers = p.quiz[slug] ?? {};
  return Object.values(answers).filter((a) => a.firstTryCorrect).length;
}

export function lessonXp(
  p: Progress,
  lesson: LessonMeta,
  review: ReviewSummary | undefined,
) {
  let xp = 0;
  if (isLessonRead(p, lesson)) xp += XP.lesson;
  xp += quizFirstTryCorrect(p, lesson.slug) * XP.quizAnswer;
  if (review?.status === "passed") {
    xp += review.score * XP.perScorePoint;
    if (review.bonus) xp += XP.bonus;
  }
  return xp;
}

export function totalXp(
  p: Progress,
  lessons: LessonMeta[],
  reviews: Record<string, ReviewSummary>,
) {
  return lessons.reduce((sum, l) => sum + lessonXp(p, l, reviews[l.slug]), 0);
}

export function levelFor(xp: number) {
  let index = 0;
  LEVELS.forEach((lvl, i) => {
    if (xp >= lvl.min) index = i;
  });
  const current = LEVELS[index];
  const next = LEVELS[index + 1] ?? null;
  const progress = next ? (xp - current.min) / (next.min - current.min) : 1;
  return { index, current, next, progress };
}
