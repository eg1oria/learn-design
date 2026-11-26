import type { Difficulty } from "@/content/types";


export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-medium text-subtle">{children}</p>;
}

/** Блок урока с номером и заголовком */
export function LessonSection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border pt-10">
      <p className="mb-2 text-sm font-medium tabular-nums text-subtle">
        {String(index).padStart(2, "0")}
      </p>
      <h2 id={`${id}-title`} className="mb-6 text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-border bg-bg p-4 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

const BADGE_TONES = {
  neutral: "bg-surface-2 text-muted",
  accent: "bg-accent-soft text-accent",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
} as const;

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof BADGE_TONES;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE_TONES[tone]}`}
    >
      {children}
    </span>
  );
}

const CALLOUT = {
  why: { label: "Почему так делают", cls: "border-accent/30 bg-accent-soft" },
  tip: { label: "Совет", cls: "border-success/30 bg-success-soft" },
  warn: { label: "Осторожно", cls: "border-warning/30 bg-warning-soft" },
} as const;

export function Callout({
  tone,
  title,
  children,
}: {
  tone: keyof typeof CALLOUT;
  title: string;
  children: React.ReactNode;
}) {
  const c = CALLOUT[tone];
  return (
    <aside className={`rounded-xl border p-4 ${c.cls}`}>
      <p className="mb-1 text-xs font-medium text-muted">{c.label}</p>
      <p className="mb-1 font-semibold">{title}</p>
      <div className="text-muted">{children}</div>
    </aside>
  );
}

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  1: "Лёгкое",
  2: "Среднее",
  3: "Сложное",
};

export function DifficultyMeter({ value }: { value: Difficulty }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`h-3 w-1.5 rounded-sm ${n <= value ? "bg-fg" : "bg-border-strong"}`}
          />
        ))}
      </span>
      Сложность: {DIFFICULTY_LABEL[value]}
    </span>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className="h-2 w-full overflow-hidden rounded-full bg-surface-2"
    >
      <div
        className="h-full rounded-full bg-accent transition-[width] duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

