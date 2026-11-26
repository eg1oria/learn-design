"use client";

import Link from "next/link";
import type { CourseModule } from "@/content/modules";
import { useProgress, type Progress } from "@/lib/progress";
import type { ReviewSummary } from "@/lib/reviews";
import { isLessonRead, levelFor, LEVELS, totalXp, type LessonMeta } from "@/lib/xp";
import { ArrowRightIcon } from "../icons";
import { Badge, ProgressBar } from "../ui";

type Props = {
  lessons: LessonMeta[];
  reviews: Record<string, ReviewSummary>;
  totalModules: number;
};

function pickContinue(p: Progress, lessons: LessonMeta[], reviews: Record<string, ReviewSummary>) {
  const notPassed = lessons.filter((l) => reviews[l.slug]?.status !== "passed");
  const last = lessons.find((l) => l.slug === p.lastLesson);
  if (last && reviews[last.slug]?.status !== "passed") return last;
  return notPassed[0] ?? lessons[lessons.length - 1];
}

export function ProgressPanel({ lessons, reviews, totalModules }: Props) {
  const p = useProgress();
  const xp = totalXp(p, lessons, reviews);
  const level = levelFor(xp);
  const passed = lessons.filter((l) => reviews[l.slug]?.status === "passed").length;
  const read = lessons.filter((l) => isLessonRead(p, l)).length;
  const target = pickContinue(p, lessons, reviews);
  const started = Boolean(p.lastLesson) || xp > 0;

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-stretch">
      <div className="rounded-2xl border border-border p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-medium text-subtle">Твой уровень</p>
          <p className="text-sm text-subtle tabular-nums">{xp} XP</p>
        </div>
        <p className="mt-1 text-2xl font-semibold tracking-tight">{level.current.name}</p>
        <div className="mt-4">
          <ProgressBar value={level.progress} label="Прогресс до следующего уровня" />
          <p className="mt-2 text-sm text-muted tabular-nums">
            {level.next
              ? `До уровня «${level.next.name}» — ${level.next.min - xp} XP`
              : "Максимальный уровень"}
          </p>
        </div>
        <ol className="mt-5 flex flex-wrap gap-x-1 gap-y-2 text-xs" aria-label="Уровни курса">
          {LEVELS.map((l, i) => (
            <li
              key={l.name}
              className={`rounded-full px-2.5 py-1 ${
                i === level.index
                  ? "bg-accent text-accent-fg"
                  : i < level.index
                    ? "bg-accent-soft text-accent"
                    : "bg-surface-2 text-subtle"
              }`}
            >
              {l.name}
            </li>
          ))}
        </ol>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5">
          <div>
            <dt className="text-sm text-subtle">Уроков пройдено</dt>
            <dd className="text-xl font-semibold tabular-nums">
              {read} <span className="text-base font-normal text-subtle">из {totalModules}</span>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-subtle">Заданий принято</dt>
            <dd className="text-xl font-semibold tabular-nums">
              {passed} <span className="text-base font-normal text-subtle">из {totalModules}</span>
            </dd>
          </div>
        </dl>
      </div>

      <Link
        href={`/lessons/${target.slug}`}
        prefetch
        className="group flex flex-col justify-between gap-6 rounded-2xl bg-accent p-5 text-accent-fg transition-colors hover:bg-accent-hover sm:p-6 md:w-72"
      >
        <span className="text-sm font-medium opacity-90">{started ? "Продолжить" : "Начать курс"}</span>
        <span>
          <span className="block text-sm opacity-90">Урок {target.module}</span>
          <span className="mt-1 flex items-center justify-between gap-3 text-xl font-semibold">
            {target.title}
            <ArrowRightIcon size={20} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
          </span>
        </span>
      </Link>
    </div>
  );
}

export function CourseMap({
  modules,
  lessons,
  reviews,
}: {
  modules: CourseModule[];
  lessons: LessonMeta[];
  reviews: Record<string, ReviewSummary>;
}) {
  const p = useProgress();
  return (
    <ol className="flex flex-col divide-y divide-border rounded-2xl border border-border">
      {modules.map((m) => {
        const lesson = lessons.find((l) => l.module === m.number);
        const review = lesson ? reviews[lesson.slug] : undefined;
        const steps = lesson ? (p.steps[lesson.slug]?.length ?? 0) : 0;

        let status: React.ReactNode;
        if (!lesson) status = <Badge>Скоро</Badge>;
        else if (review?.status === "passed") status = <Badge tone="success">Принято · {review.score}/10</Badge>;
        else if (review?.status === "needs-work") status = <Badge tone="warning">Доработать</Badge>;
        else if (isLessonRead(p, lesson)) status = <Badge tone="accent">Ждёт сдачи</Badge>;
        else if (steps > 0 || p.lastLesson === lesson.slug) status = <Badge tone="accent">В процессе</Badge>;
        else status = <Badge>Не начат</Badge>;

        const inner = (
          <>
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums ${
                lesson ? "bg-surface-2 text-fg" : "border border-dashed border-border-strong text-subtle"
              }`}
            >
              {m.number}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className={`font-semibold ${lesson ? "text-fg" : "text-muted"}`}>
                  <span className="sr-only">Модуль {m.number}. </span>
                  {m.title}
                </span>
                {status}
              </span>
              <span className="mt-1 block text-sm text-muted">{m.learn}</span>
            </span>
            {lesson && (
              <ArrowRightIcon
                size={18}
                className="hidden shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg sm:block"
              />
            )}
          </>
        );

        return (
          <li key={m.number}>
            {lesson ? (
              <Link
                href={`/lessons/${lesson.slug}`}
        prefetch
                className="group flex items-start gap-4 p-4 transition-colors first:rounded-t-2xl hover:bg-surface sm:items-center sm:p-5"
              >
                {inner}
              </Link>
            ) : (
              <div className="flex items-start gap-4 p-4 sm:items-center sm:p-5">{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
