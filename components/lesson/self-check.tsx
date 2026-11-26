"use client";

import { updateProgress, useProgress } from "@/lib/progress";
import { CheckIcon } from "../icons";

/** Чек-лист задания: ученик отмечает пункты сам перед сдачей */
export function SelfCheck({
  slug,
  items,
  reviewed,
}: {
  slug: string;
  items: { id: string; text: string }[];
  /** результат проверки по пунктам, если есть */
  reviewed?: Record<string, boolean>;
}) {
  const progress = useProgress();
  const checked = progress.selfCheck[slug] ?? [];
  const toggle = (id: string) =>
    updateProgress((p) => {
      const list = p.selfCheck[slug] ?? [];
      const next = list.includes(id) ? list.filter((v) => v !== id) : [...list, id];
      return { ...p, selfCheck: { ...p.selfCheck, [slug]: next } };
    });

  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => {
        const on = checked.includes(item.id);
        const verdict = reviewed?.[item.id];
        return (
          <li key={item.id}>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 hover:bg-surface">
              <input
                type="checkbox"
                checked={on}
                onChange={() => toggle(item.id)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-accent ${
                  on ? "border-accent bg-accent text-accent-fg" : "border-border-strong"
                }`}
              >
                {on && <CheckIcon size={12} />}
              </span>
              <span className="flex-1 text-fg">{item.text}</span>
              {verdict !== undefined && (
                <span
                  className={`shrink-0 text-xs font-medium ${verdict ? "text-success" : "text-danger"}`}
                >
                  {verdict ? "принято" : "доработать"}
                </span>
              )}
            </label>
          </li>
        );
      })}
    </ul>
  );
}
