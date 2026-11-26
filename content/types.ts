import type { ShortcutId } from "./shortcuts";
import type { TermId } from "./glossary";

export type { ShortcutId, TermId };

/** Интерактивные виджеты. Реестр: components/demos/index.tsx */
export type DemoId =
  | "figma-ui-map"
  | "align-playground"
  | "contrast-checker"
  | "palette-builder"
  | "hierarchy-toggle"
  | "type-scale"
  | "reading-comfort"
  | "spacing-card"
  | "layout-grid"
  | "gestalt"
  | "squint-test"
  | "auto-layout"
  | "hug-fill-fixed"
  | "main-instance"
  | "variants";

/** Живые HTML-схемы внутри теории. Реестр: components/figures/index.tsx */
export type FigureId =
  | "layers-order"
  | "frame-nesting"
  | "group-vs-frame"
  | "shapes-to-icon"
  | "fill-stroke"
  | "color-models"
  | "palette-roles"
  | "single-accent"
  | "type-levers"
  | "chat-list-type"
  | "spacing-scale"
  | "inner-outer"
  | "grid-anatomy"
  | "ios-list"
  | "reading-order"
  | "focal-point"
  | "auto-layout-anatomy"
  | "nested-layouts"
  | "hug-buttons"
  | "component-anatomy"
  | "button-family";

/** Макеты для режима «Найди 5 ошибок». Реестр: components/spot/spot-errors.tsx */
export type SpotMockId =
  | "broken-drink-card"
  | "broken-promo"
  | "broken-menu-card"
  | "broken-spacing"
  | "broken-composition";

/**
 * Блок текста. Внутри строк работает простая разметка:
 * **жирный**, `Название в интерфейсе Figma`, [[k:id]] — горячая клавиша,
 * [текст](https://ссылка).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; tone: "why" | "tip" | "warn"; title: string; text: string }
  | { type: "figure"; id: FigureId; caption?: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type Difficulty = 1 | 2 | 3;

export interface QuizQuestion {
  q: string;
  options: string[];
  /** индекс правильного варианта */
  correct: number;
  explain: string;
}

export interface Lesson {
  slug: string;
  module: number;
  title: string;
  summary: string;
  minutes: number;

  /** 1. Зачем это нужно */
  why: { text: string; example: { product: string; text: string } };

  /** 2. Теория */
  theory: Block[];
  /** Разбор реального интерфейса: «как это сделано» */
  caseStudy: { product: string; title: string; text: string; figure?: FigureId };

  /** 3. Интерактивная демонстрация */
  demos: { id: DemoId; title: string; intro: string }[];
  spotErrors?: {
    mock: SpotMockId;
    intro: string;
    /** id совпадают с <Spot id> внутри макета */
    errors: { id: string; title: string; explain: string }[];
  };

  /** 4. Пошаговый гайд в Figma */
  figmaSteps: { title: string; text: string }[];

  /** 5. Мини-квиз */
  quiz: QuizQuestion[];

  /** 6. Задание */
  assignment: {
    title: string;
    difficulty: Difficulty;
    /** что это даёт сквозному проекту «Зерно» */
    projectStep: string;
    brief: Block[];
    /** критерии проверки: по ним агент ставит оценку */
    checklist: { id: string; text: string }[];
    bonus: { title: string; text: string };
  };

  /** 9. Шпаргалка урока */
  cheatsheet: { keys: ShortcutId[]; terms: TermId[] };
}

/** Формат файла content/reviews/<slug>.json */
export interface ReviewFile {
  slug: string;
  attempts: ReviewAttempt[];
}

export interface ReviewAttempt {
  /** YYYY-MM-DD */
  date: string;
  /** ссылка на фрейм в Figma или пометка «скриншот» */
  source?: string;
  /** 0–10 */
  score: number;
  status: "passed" | "needs-work";
  /** id пункта чек-листа → выполнен ли */
  checklist: Record<string, boolean>;
  good: string[];
  fix: { what: string; why: string; how: string }[];
  growth: string;
  /** сделана ли бонусная задача */
  bonus?: boolean;
  /** что изменилось по сравнению с прошлой попыткой */
  progressNote?: string;
}
