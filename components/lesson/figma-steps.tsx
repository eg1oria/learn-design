"use client";

import { updateProgress, useProgress } from "@/lib/progress";
import { XP } from "@/lib/xp";
import { CheckIcon } from "../icons";
import { OsToggle } from "../keys";
import { ProgressBar } from "../ui";

export function FigmaSteps({
  slug,
  steps,
}: {
  slug: string;
  steps: { title: string; content: React.ReactNode }[];
}) {
  const progress = useProgress();
  const done = progress.steps[slug] ?? [];
  const count = steps.filter((_, i) => done.includes(i)).length;
  const complete = count === steps.length;

  const toggle = (i: number) =>
    updateProgress((p) => {
      const list = p.steps[slug] ?? [];
      const next = list.includes(i) ? list.filter((v) => v !== i) : [...list, i];
      return { ...p, steps: { ...p.steps, [slug]: next } };
    });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <OsToggle />
        <p className="text-sm text-muted tabular-nums" aria-live="polite">
          {complete ? `Все шаги пройдены · +${XP.lesson} XP` : `Сделано ${count} из ${steps.length}`}
        </p>
      </div>
      <ProgressBar value={count / steps.length} label="Прогресс по шагам" />
      <ol className="flex flex-col gap-2">
        {steps.map((step, i) => {
          const checked = done.includes(i);
          return (
            <li
              key={i}
              className={`rounded-xl border transition-colors ${
                checked ? "border-border bg-surface" : "border-border bg-bg"
              }`}
            >
              <div className="flex gap-3 p-4">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  aria-label={`Шаг ${i + 1}: ${step.title}`}
                  onClick={() => toggle(i)}
                  className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors ${
                    checked
                      ? "border-accent bg-accent text-accent-fg"
                      : "border-border-strong text-subtle hover:border-accent"
                  }`}
                >
                  {checked ? <CheckIcon size={14} /> : i + 1}
                </button>
                <div className="min-w-0 flex-1">
                  <p className={`font-semibold ${checked ? "text-muted" : "text-fg"}`}>{step.title}</p>
                  <div className="mt-1 text-muted leading-7">{step.content}</div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
