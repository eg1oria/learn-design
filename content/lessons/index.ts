import type { Lesson } from "../types";
import { lesson as l00 } from "./00-znakomstvo";
import { lesson as l01 } from "./01-figury-i-sloi";
import { lesson as l02 } from "./02-cvet";
import { lesson as l03 } from "./03-tipografika";
import { lesson as l04 } from "./04-otstupy-i-setki";
import { lesson as l05 } from "./05-kompoziciya";
import { lesson as l06 } from "./06-auto-layout";
import { lesson as l07 } from "./07-komponenty";

/**
 * Все готовые уроки по порядку модулей.
 * Чтобы добавить урок: создай content/lessons/NN-slug.ts и добавь его сюда.
 */
export const lessons: Lesson[] = [l00, l01, l02, l03, l04, l05, l06, l07].sort((a, b) => a.module - b.module);

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((l) => l.slug === slug);
}

export function getLessonByModule(module: number): Lesson | undefined {
  return lessons.find((l) => l.module === module);
}

export function lessonMeta(l: Lesson) {
  return {
    slug: l.slug,
    module: l.module,
    title: l.title,
    steps: l.figmaSteps.length,
    quiz: l.quiz.length,
  };
}
