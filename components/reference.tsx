"use client";

import { useId, useState } from "react";
import { glossary } from "@/content/glossary";
import { modules } from "@/content/modules";
import { shortcuts } from "@/content/shortcuts";
import { SearchIcon } from "./icons";
import { KeyCombo } from "./keys";

function ModuleFilter({
  available,
  value,
  onChange,
}: {
  available: number[];
  value: number | null;
  onChange: (v: number | null) => void;
}) {
  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-sm transition-colors ${
      active
        ? "border-accent bg-accent text-accent-fg"
        : "border-border text-muted hover:border-border-strong hover:text-fg"
    }`;
  return (
    <div role="group" aria-label="Фильтр по модулю" className="flex flex-wrap gap-2">
      <button type="button" aria-pressed={value === null} onClick={() => onChange(null)} className={chip(value === null)}>
        Все
      </button>
      {available.map((m) => (
        <button key={m} type="button" aria-pressed={value === m} onClick={() => onChange(m)} className={chip(value === m)}>
          {m}. {modules[m].title}
        </button>
      ))}
    </div>
  );
}

export function GlossaryList() {
  const [query, setQuery] = useState("");
  const [mod, setMod] = useState<number | null>(null);
  const id = useId();
  const entries = Object.entries(glossary);
  const available = [...new Set(entries.map(([, t]) => t.module))].sort((a, b) => a - b);
  const q = query.trim().toLowerCase();
  const filtered = entries
    .filter(([, t]) => mod === null || t.module === mod)
    .filter(([, t]) => !q || `${t.en} ${t.ru} ${t.def}`.toLowerCase().includes(q))
    .sort(([, a], [, b]) => a.en.localeCompare(b.en));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <label htmlFor={id} className="sr-only">
          Поиск по терминам
        </label>
        <div className="flex h-11 max-w-md items-center gap-2 rounded-xl border border-border bg-bg px-3 focus-within:border-accent">
          <SearchIcon size={16} className="text-subtle" />
          <input
            id={id}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Frame, контраст, line height…"
            className="w-full bg-transparent outline-none placeholder:text-subtle"
          />
        </div>
        <ModuleFilter available={available} value={mod} onChange={setMod} />
      </div>
      <p className="text-sm text-subtle" aria-live="polite">
        {filtered.length} {plural(filtered.length, ["термин", "термина", "терминов"])}
      </p>
      <dl className="grid gap-x-8 sm:grid-cols-2">
        {filtered.map(([key, t]) => (
          <div key={key} className="border-t border-border py-4">
            <dt className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold">{t.en}</span>
              <span className="text-muted">{t.ru}</span>
              <span className="ml-auto text-xs text-subtle">модуль {t.module}</span>
            </dt>
            <dd className="mt-1 text-muted">{t.def}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ShortcutTable() {
  const [mod, setMod] = useState<number | null>(null);
  const entries = Object.entries(shortcuts).filter(([key]) => key !== "copy-link");
  const available = [...new Set(entries.map(([, s]) => s.module))].sort((a, b) => a - b);
  const groups = available
    .filter((m) => mod === null || m === mod)
    .map((m) => ({ module: m, items: entries.filter(([, s]) => s.module === m) }));

  return (
    <div className="flex flex-col gap-8">
      <ModuleFilter available={available} value={mod} onChange={setMod} />
      {groups.map((g) => (
        <section key={g.module} aria-labelledby={`m${g.module}`}>
          <h2 id={`m${g.module}`} className="mb-3 text-lg font-semibold">
            <span className="text-subtle tabular-nums">{g.module}.</span> {modules[g.module].title}
          </h2>
          <div className="overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Действие
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Mac
                  </th>
                  <th scope="col" className="hidden px-4 py-2.5 font-medium sm:table-cell">
                    Windows
                  </th>
                </tr>
              </thead>
              <tbody>
                {g.items.map(([key, s]) => (
                  <tr key={key} className="border-t border-border align-top">
                    <td className="px-4 py-2.5">
                      {s.action}
                      {"note" in s && s.note && <span className="block text-xs text-subtle">{s.note}</span>}
                      <span className="mt-1.5 flex items-center gap-2 sm:hidden">
                        <span className="text-xs text-subtle">Win</span>
                        <KeyCombo keys={s.win} />
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <KeyCombo keys={s.mac} />
                    </td>
                    <td className="hidden px-4 py-2.5 sm:table-cell">
                      <KeyCombo keys={s.win} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}

function plural(n: number, forms: [string, string, string]) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}
