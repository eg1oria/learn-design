"use client";

import type { QuizQuestion } from "@/content/types";
import { updateProgress, useProgress } from "@/lib/progress";
import { XP } from "@/lib/xp";
import { CheckIcon, ResetIcon, XIcon } from "../icons";

export function Quiz({ slug, questions }: { slug: string; questions: QuizQuestion[] }) {
  const progress = useProgress();
  const answers = progress.quiz[slug] ?? {};
  const answered = Object.keys(answers).length;
  const firstTry = Object.values(answers).filter((a) => a.firstTryCorrect).length;
  const correctNow = questions.filter((q, i) => answers[i]?.choice === q.correct).length;

  const answer = (qi: number, choice: number) =>
    updateProgress((p) => {
      const current = p.quiz[slug] ?? {};
      const prev = current[qi];
      if (prev && prev.choice >= 0) return p; // ответ зафиксирован
      // firstTryCorrect считается только по самой первой попытке
      const firstTryCorrect = prev ? prev.firstTryCorrect : choice === questions[qi].correct;
      return {
        ...p,
        quiz: { ...p.quiz, [slug]: { ...current, [qi]: { choice, firstTryCorrect } } },
      };
    });

  const retry = () =>
    updateProgress((p) => {
      const current = p.quiz[slug] ?? {};
      const kept: typeof current = {};
      // сохраняем факт первой попытки, но очищаем выбор
      for (const [k, v] of Object.entries(current)) kept[Number(k)] = { choice: -1, firstTryCorrect: v.firstTryCorrect };
      return { ...p, quiz: { ...p.quiz, [slug]: kept } };
    });

  const answeredNow = questions.filter((_, i) => (answers[i]?.choice ?? -1) >= 0).length;
  const finished = answeredNow === questions.length;

  return (
    <div className="flex flex-col gap-6">
      {questions.map((q, qi) => {
        const a = answers[qi];
        const chosen = a && a.choice >= 0 ? a.choice : null;
        return (
          <fieldset key={qi} className="flex flex-col gap-3">
            <legend className="mb-3 font-semibold text-fg">
              <span className="mr-2 text-subtle tabular-nums">{qi + 1}.</span>
              {q.q}
            </legend>
            <div className="flex flex-col gap-2">
              {q.options.map((opt, oi) => {
                const isChosen = chosen === oi;
                const isCorrect = q.correct === oi;
                const reveal = chosen !== null;
                let cls = "border-border hover:border-border-strong bg-bg";
                if (reveal && isCorrect) cls = "border-success bg-success-soft";
                else if (reveal && isChosen) cls = "border-danger bg-danger-soft";
                else if (reveal) cls = "border-border bg-bg opacity-70";
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={reveal}
                    onClick={() => answer(qi, oi)}
                    aria-pressed={isChosen}
                    className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-default ${cls}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border ${
                        reveal && isCorrect
                          ? "border-success bg-success text-bg"
                          : reveal && isChosen
                            ? "border-danger bg-danger text-bg"
                            : "border-border-strong"
                      }`}
                    >
                      {reveal && isCorrect && <CheckIcon size={12} />}
                      {reveal && isChosen && !isCorrect && <XIcon size={12} />}
                    </span>
                    <span className="text-fg">
                      {opt}
                      {reveal && isCorrect && <span className="sr-only"> — правильный ответ</span>}
                      {reveal && isChosen && !isCorrect && <span className="sr-only"> — неверно</span>}
                    </span>
                  </button>
                );
              })}
            </div>
            {chosen !== null && (
              <p aria-live="polite" className="rounded-xl bg-surface px-4 py-3 text-muted">
                <span className={`font-semibold ${chosen === q.correct ? "text-success" : "text-danger"}`}>
                  {chosen === q.correct ? "Верно. " : "Не совсем. "}
                </span>
                {q.explain}
              </p>
            )}
          </fieldset>
        );
      })}

      {finished && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4">
          <p>
            <span className="font-semibold">
              {correctNow} из {questions.length} верно.
            </span>{" "}
            <span className="text-muted">
              С первой попытки: {firstTry} · +{firstTry * XP.quizAnswer} XP
            </span>
          </p>
          {correctNow < questions.length && (
            <button
              type="button"
              onClick={retry}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg"
            >
              <ResetIcon size={14} /> Пройти ещё раз
            </button>
          )}
        </div>
      )}
      {!finished && answered === 0 && (
        <p className="text-sm text-subtle">
          XP начисляются только за ответы с первой попытки: {XP.quizAnswer} XP за каждый.
        </p>
      )}
    </div>
  );
}
