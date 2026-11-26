import type { Lesson, ReviewAttempt, ReviewFile } from "@/content/types";
import { XP } from "@/lib/xp";
import { CheckIcon, XIcon } from "../icons";
import { Badge } from "../ui";

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ];
  return `${d} ${months[(m ?? 1) - 1]} ${y}`;
}

export function Feedback({ lesson, review }: { lesson: Lesson; review: ReviewFile | null }) {
  if (!review) {
    return (
      <div className="rounded-2xl border border-dashed border-border-strong p-6 text-center">
        <p className="font-semibold">Задание ещё не проверено</p>
        <p className="mt-1 text-muted">
          Сдай работу по инструкции выше — здесь появятся оценка и разбор.
        </p>
      </div>
    );
  }

  const attempts = review.attempts;
  const last = attempts[attempts.length - 1];
  const earlier = attempts.slice(0, -1).reverse();

  return (
    <div className="flex flex-col gap-6">
      <Attempt lesson={lesson} attempt={last} number={attempts.length} />
      {earlier.length > 0 && (
        <details className="group rounded-2xl border border-border">
          <summary className="cursor-pointer list-none rounded-2xl px-5 py-4 font-medium hover:bg-surface">
            Прошлые попытки · {earlier.length}
          </summary>
          <div className="flex flex-col gap-6 border-t border-border p-5">
            {earlier.map((a, i) => (
              <Attempt
                key={a.date + i}
                lesson={lesson}
                attempt={a}
                number={attempts.length - 1 - i}
                compact
              />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

function Attempt({
  lesson,
  attempt,
  number,
  compact,
}: {
  lesson: Lesson;
  attempt: ReviewAttempt;
  number: number;
  compact?: boolean;
}) {
  const passed = attempt.status === "passed";
  return (
    <article className={compact ? "" : "rounded-2xl border border-border p-5 sm:p-6"}>
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-3xl font-semibold tabular-nums tracking-tight">
          {attempt.score}
          <span className="text-lg text-subtle">/10</span>
        </p>
        <Badge tone={passed ? "success" : "warning"}>{passed ? "Принято" : "Нужно доработать"}</Badge>
        <p className="text-sm text-subtle">
          Попытка {number} · {formatDate(attempt.date)}
          {passed && ` · +${attempt.score * XP.perScorePoint + (attempt.bonus ? XP.bonus : 0)} XP`}
        </p>
      </header>

      {attempt.progressNote && (
        <p className="mt-4 rounded-xl bg-accent-soft px-4 py-3 text-fg">
          <span className="font-semibold">Прогресс с прошлой попытки. </span>
          {attempt.progressNote}
        </p>
      )}

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <section>
          <h3 className="mb-2 font-semibold">Что получилось</h3>
          <ul className="flex flex-col gap-2 text-muted">
            {attempt.good.map((g, i) => (
              <li key={i} className="flex gap-2">
                <CheckIcon size={16} className="mt-1 shrink-0 text-success" />
                {g}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="mb-2 font-semibold">Критерии</h3>
          <ul className="flex flex-col gap-1.5 text-sm">
            {lesson.assignment.checklist.map((c) => {
              const ok = attempt.checklist[c.id];
              if (ok === undefined) return null;
              return (
                <li key={c.id} className="flex gap-2">
                  {ok ? (
                    <CheckIcon size={14} className="mt-0.5 shrink-0 text-success" />
                  ) : (
                    <XIcon size={14} className="mt-0.5 shrink-0 text-danger" />
                  )}
                  <span className={ok ? "text-muted" : "text-fg"}>{c.text}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {attempt.fix.length > 0 && (
        <section className="mt-6">
          <h3 className="mb-3 font-semibold">Что исправить</h3>
          <ol className="flex flex-col gap-3">
            {attempt.fix.map((f, i) => (
              <li key={i} className="rounded-xl bg-surface p-4">
                <p className="font-medium">
                  <span className="mr-2 text-subtle tabular-nums">{i + 1}.</span>
                  {f.what}
                </p>
                <dl className="mt-2 grid gap-1 text-sm sm:grid-cols-[96px_1fr]">
                  <dt className="text-subtle">Почему важно</dt>
                  <dd className="text-muted">{f.why}</dd>
                  <dt className="text-subtle">Как в Figma</dt>
                  <dd className="text-muted">{f.how}</dd>
                </dl>
              </li>
            ))}
          </ol>
        </section>
      )}

      {attempt.growth && (
        <section className="mt-6">
          <h3 className="mb-1 font-semibold">Совет на вырост</h3>
          <p className="text-muted">{attempt.growth}</p>
        </section>
      )}
    </article>
  );
}
