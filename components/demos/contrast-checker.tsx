"use client";

import { useId, useState } from "react";
import { contrastRatio, fixContrast, formatRatio, normalizeHex } from "@/lib/color";
import { CheckIcon, SwapIcon, XIcon } from "../icons";

const PRESETS = [
  { label: "Серый #999 на белом", fg: "#999999", bg: "#FFFFFF" },
  { label: "Серый #767676 на белом", fg: "#767676", bg: "#FFFFFF" },
  { label: "Белый на жёлтом", fg: "#FFFFFF", bg: "#F2C14E" },
  { label: "Кофе на сливках", fg: "#6F4E37", bg: "#F5EBDD" },
];

export function ContrastChecker() {
  const [fg, setFg] = useState("#999999");
  const [bg, setBg] = useState("#FFFFFF");
  const ratio = contrastRatio(fg, bg);
  const fixed = fixContrast(fg, bg, 4.5);

  const checks = [
    { label: "Обычный текст", sub: "AA · от 4.5:1", pass: ratio >= 4.5 },
    { label: "Крупный текст", sub: "AA · от 3:1 (24 px или 19 px жирный)", pass: ratio >= 3 },
    { label: "Иконки и границы полей", sub: "AA · от 3:1", pass: ratio >= 3 },
    { label: "Обычный текст, строго", sub: "AAA · от 7:1", pass: ratio >= 7 },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <ColorField label="Цвет текста" value={fg} onChange={setFg} />
        <button
          type="button"
          onClick={() => {
            setFg(bg);
            setBg(fg);
          }}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm text-muted transition-colors hover:text-fg sm:w-10 sm:px-0"
          aria-label="Поменять цвета местами"
          title="Поменять местами"
        >
          <SwapIcon size={16} />
          <span className="sm:sr-only">Поменять местами</span>
        </button>
        <ColorField label="Цвет фона" value={bg} onChange={setBg} />
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setFg(p.fg);
              setBg(p.bg);
            }}
            className="rounded-full border border-border px-3 py-1 text-sm text-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div
          className="flex flex-col gap-3 rounded-xl border border-border p-5"
          style={{ background: bg, color: fg }}
        >
          <p style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>Капучино 0,3 л</p>
          <p style={{ fontSize: 16, lineHeight: 1.5 }}>
            Двойной эспрессо и молоко, взбитое в плотную пену. Готовим за 3 минуты.
          </p>
          <p style={{ fontSize: 12, lineHeight: 1.4 }}>Мелкий текст 12 px читается хуже всех</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="flex items-baseline gap-2">
            <span className="text-4xl font-semibold tabular-nums tracking-tight">
              {formatRatio(ratio)}
            </span>
            <span className="text-muted">контраст</span>
          </p>
          <ul className="flex flex-col gap-2">
            {checks.map((c) => (
              <li key={c.label} className="flex items-start gap-2">
                <span
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                    c.pass ? "bg-success-soft text-success" : "bg-danger-soft text-danger"
                  }`}
                >
                  {c.pass ? <CheckIcon size={12} /> : <XIcon size={12} />}
                </span>
                <span>
                  <span className="font-medium">{c.label}</span>
                  <span className="sr-only">{c.pass ? ": проходит" : ": не проходит"}</span>
                  <span className="block text-sm text-subtle">{c.sub}</span>
                </span>
              </li>
            ))}
          </ul>
          {ratio < 4.5 && fixed && (
            <button
              type="button"
              onClick={() => setFg(fixed)}
              className="mt-1 flex items-center gap-2 self-start rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              <span
                className="size-4 rounded-sm border border-white/40"
                style={{ background: fixed }}
                aria-hidden="true"
              />
              Подобрать текст {fixed} — тот же оттенок, другая светлота
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="flex h-10 items-center gap-2 rounded-lg border border-border bg-bg pr-3 pl-1 focus-within:border-accent">
        <input
          type="color"
          value={value.toLowerCase()}
          onChange={(e) => {
            setDraft(null);
            onChange(e.target.value.toUpperCase());
          }}
          aria-label={`${label}: палитра`}
          className="size-8 cursor-pointer rounded-md border-0 bg-transparent p-0"
        />
        <input
          id={id}
          value={draft ?? value}
          onChange={(e) => {
            setDraft(e.target.value);
            const hex = normalizeHex(e.target.value);
            if (hex) onChange(hex);
          }}
          onBlur={() => setDraft(null)}
          spellCheck={false}
          className="w-full bg-transparent font-medium uppercase tabular-nums outline-none"
        />
      </div>
    </div>
  );
}
