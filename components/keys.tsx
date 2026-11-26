"use client";

import { getShortcut, type ShortcutId } from "@/content/shortcuts";
import { setOs, useOs } from "@/lib/progress";

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-border-strong bg-bg px-1.5 text-xs font-medium text-fg shadow-[0_1px_0_var(--border-strong)]">
      {children}
    </kbd>
  );
}

export function KeyCombo({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1 align-middle">
      {keys.map((k, i) => (
        <Kbd key={i}>{k}</Kbd>
      ))}
    </span>
  );
}

/** Горячая клавиша по id — в раскладке текущей ОС */
export function Keys({ id }: { id: ShortcutId }) {
  const os = useOs();
  const s = getShortcut(id);
  return (
    <span className="whitespace-nowrap" title={s.action}>
      <KeyCombo keys={os === "mac" ? s.mac : s.win} />
    </span>
  );
}

export function OsToggle() {
  const os = useOs();
  return (
    <div
      role="radiogroup"
      aria-label="Раскладка горячих клавиш"
      className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-sm"
    >
      {(
        [
          ["mac", "Mac"],
          ["win", "Windows"],
        ] as const
      ).map(([value, label]) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={os === value}
          onClick={() => setOs(value)}
          className={`rounded-md px-3 py-1 transition-colors ${
            os === value ? "bg-bg font-medium text-fg shadow-sm" : "text-muted hover:text-fg"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
