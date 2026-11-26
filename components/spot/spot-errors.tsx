"use client";

import { useState } from "react";
import type { SpotMockId } from "@/content/types";
import { updateProgress, useProgress } from "@/lib/progress";
import { CheckIcon, SearchIcon } from "../icons";
import { BrokenComposition, BrokenDrinkCard, BrokenMenuCard, BrokenPromo, BrokenSpacing } from "./mocks";
import { SpotContext, type Ctx } from "./spot";

const MOCKS: Record<SpotMockId, React.ComponentType> = {
  "broken-drink-card": BrokenDrinkCard,
  "broken-promo": BrokenPromo,
  "broken-menu-card": BrokenMenuCard,
  "broken-spacing": BrokenSpacing,
  "broken-composition": BrokenComposition,
};

export function SpotErrors({
  slug,
  mock,
  errors,
}: {
  slug: string;
  mock: SpotMockId;
  errors: { id: string; title: string; explain: string }[];
}) {
  const progress = useProgress();
  const found = progress.spots[slug] ?? [];
  const [revealed, setRevealed] = useState(false);
  const [miss, setMiss] = useState(0);
  const Mock = MOCKS[mock];
  const ids = errors.map((e) => e.id);

  const ctx: Ctx = {
    isShown: (id) => revealed || found.includes(id),
    numberOf: (id) => ids.indexOf(id) + 1,
    find: (id) => {
      if (found.includes(id)) return;
      updateProgress((p) => ({ ...p, spots: { ...p.spots, [slug]: [...(p.spots[slug] ?? []), id] } }));
    },
  };

  const count = found.filter((id) => ids.includes(id)).length;
  const done = count === errors.length;

  return (
    <div className="grid gap-6 md:grid-cols-[340px_1fr]">
      <div
        className="canvas-bg flex cursor-crosshair justify-center rounded-xl p-4 sm:p-6"
        onClick={() => setMiss((m) => m + 1)}
      >
        <SpotContext.Provider value={ctx}>
          <Mock />
        </SpotContext.Provider>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="font-semibold tabular-nums">
            {done ? "Все ошибки найдены" : `Найдено ${count} из ${errors.length}`}
          </p>
          <div className="flex gap-2">
            {!revealed && !done && (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                Показать все
              </button>
            )}
            {(count > 0 || revealed) && (
              <button
                type="button"
                onClick={() => {
                  setRevealed(false);
                  setMiss(0);
                  updateProgress((p) => ({ ...p, spots: { ...p.spots, [slug]: [] } }));
                }}
                className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                Начать заново
              </button>
            )}
          </div>
        </div>
        {miss > 0 && !done && (
          <p className="text-sm text-subtle">
            Кликов мимо: {miss}. Смотри на выравнивание, промежутки, размеры и цвет.
          </p>
        )}
        <ol className="flex flex-col gap-2">
          {errors.map((err, i) => {
            const shown = revealed || found.includes(err.id);
            return (
              <li
                key={err.id}
                className={`flex gap-3 rounded-xl border p-3 ${
                  shown ? "border-border bg-bg" : "border-dashed border-border-strong"
                }`}
              >
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    shown ? "bg-[#C0392B] text-white" : "bg-surface-2 text-subtle"
                  }`}
                >
                  {i + 1}
                </span>
                {shown ? (
                  <span>
                    <span className="flex items-center gap-1.5 font-medium">
                      {err.title}
                      {found.includes(err.id) && (
                        <CheckIcon size={14} className="text-success" />
                      )}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{err.explain}</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-sm text-subtle">
                    <SearchIcon size={14} /> Ещё не найдена
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
