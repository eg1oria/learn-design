"use client";

import { useState } from "react";
import { Segmented } from "../demos/typography";

/* ---------- Fill и Stroke ---------- */

export function FillStroke() {
  const items = [
    { label: "Только Fill", pos: "none", size: 80 },
    { label: "Stroke Inside", pos: "inside", size: 80 },
    { label: "Stroke Center", pos: "center", size: 88 },
    { label: "Stroke Outside", pos: "outside", size: 96 },
  ] as const;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((it) => (
        <div key={it.label} className="flex flex-col items-center gap-2 rounded-xl border border-border p-3">
          <div className="canvas-bg flex h-32 w-full items-center justify-center rounded-lg">
            <div className="relative size-20">
              <div
                className="absolute inset-0 rounded-md bg-[#E3B778]"
                style={
                  it.pos === "inside"
                    ? { boxShadow: "inset 0 0 0 8px #6F4E37" }
                    : it.pos === "center"
                      ? { outline: "8px solid #6F4E37", outlineOffset: -4 }
                      : it.pos === "outside"
                        ? { outline: "8px solid #6F4E37", outlineOffset: 0 }
                        : undefined
                }
              />
              {it.pos !== "none" && (
                <div className="pointer-events-none absolute inset-0 rounded-md outline-1 outline-dashed outline-[#2B59C3]" />
              )}
            </div>
          </div>
          <p className="text-sm font-medium">{it.label}</p>
          <p className="text-xs text-subtle tabular-nums">
            видимый размер {it.size}×{it.size}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Один цвет в трёх записях ---------- */

export function ColorModels() {
  const shades = [
    { l: 20, hex: "#45301F" },
    { l: 33, hex: "#6F4E37" },
    { l: 50, hex: "#A87A58" },
    { l: 80, hex: "#DCC9BA" },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
      <div className="flex flex-col gap-2">
        <div className="h-28 rounded-xl bg-[#6F4E37]" aria-hidden="true" />
        <p className="text-sm font-medium">Кофейный</p>
      </div>
      <div className="flex flex-col gap-3">
        <dl className="grid grid-cols-[56px_1fr] gap-x-3 gap-y-1.5 text-sm">
          <dt className="font-medium">HEX</dt>
          <dd className="tabular-nums text-muted">#6F4E37</dd>
          <dt className="font-medium">RGB</dt>
          <dd className="tabular-nums text-muted">111, 78, 55 — красного больше всего</dd>
          <dt className="font-medium">HSL</dt>
          <dd className="tabular-nums text-muted">25°, 34%, 33% — оттенок, насыщенность, светлота</dd>
        </dl>
        <div>
          <p className="mb-2 text-sm text-muted">
            Тот же оттенок, меняется только L — так в HSL делают цвет темнее или светлее:
          </p>
          <div className="flex gap-2">
            {shades.map((s) => (
              <div key={s.l} className="flex flex-1 flex-col gap-1">
                <div className="h-10 rounded-lg" style={{ background: s.hex }} aria-hidden="true" />
                <span className="text-xs text-subtle tabular-nums">L {s.l}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Роли цветов и 60-30-10 ---------- */

export function PaletteRoles() {
  const roles = [
    { name: "Neutral", text: "фон, поверхности, текст, границы", colors: ["#FFFFFF", "#F5F1EC", "#DDD5CC", "#6B5D52", "#1E1610"] },
    { name: "Primary", text: "фирменный цвет: шапка, выделенные блоки", colors: ["#F5EBDD", "#C8A27A", "#6F4E37", "#45301F"] },
    { name: "Accent", text: "главное действие на экране", colors: ["#E2683C"] },
    { name: "Semantic", text: "успех, ошибка, предупреждение", colors: ["#2E7D4F", "#C0392B", "#B7791F"] },
  ];
  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="mb-2 text-sm font-medium">60 · 30 · 10</p>
        <div className="flex h-10 overflow-hidden rounded-lg border border-border" aria-hidden="true">
          <div className="flex w-[60%] items-center bg-[#F5F1EC] px-3 text-xs font-medium text-[#1E1610]">60% нейтральный</div>
          <div className="flex w-[30%] items-center bg-[#6F4E37] px-3 text-xs font-medium text-white">30%</div>
          <div className="flex w-[10%] items-center justify-center bg-[#E2683C] text-xs font-medium text-[#1E1610]">10</div>
        </div>
        <p className="mt-2 text-sm text-muted">
          Большая часть экрана — спокойный фон, треть — фирменный цвет и вторичные поверхности,
          немного — акцент.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {roles.map((r) => (
          <li key={r.name} className="rounded-xl border border-border p-3">
            <div className="mb-2 flex gap-1" aria-hidden="true">
              {r.colors.map((c) => (
                <span key={c} className="h-8 flex-1 rounded-md border border-black/5" style={{ background: c }} />
              ))}
            </div>
            <p className="text-sm font-medium">{r.name}</p>
            <p className="text-sm text-muted">{r.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Один акцент: плеер ---------- */

export function SingleAccent() {
  const [mode, setMode] = useState<"one" | "none" | "many">("one");
  const play = mode === "none" ? "#3A3A3F" : "#22A55B";
  const heart = mode === "many" ? "#E5484D" : "#9A9AA2";
  const shuffle = mode === "many" ? "#3E7BFA" : "#9A9AA2";
  const title = mode === "many" ? "#F5B83D" : "#F2F2F3";

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Сколько акцентов"
        value={mode}
        options={[
          ["one", "Один акцент"],
          ["none", "Без акцента"],
          ["many", "Четыре акцента"],
        ]}
        onChange={setMode}
      />
      <div className="canvas-bg flex justify-center rounded-xl p-4">
        <div className="w-64 rounded-2xl bg-[#121214] p-5" aria-hidden="true">
          <div className="mb-4 aspect-square rounded-xl bg-[#2A2A2F]" />
          <p className="font-semibold" style={{ color: title }}>
            Утренний плейлист
          </p>
          <p className="text-sm text-[#A0A0A8]">Для дороги в кофейню</p>
          <div className="mt-3 h-1 rounded-full bg-[#2A2A2F]">
            <div className="h-1 w-2/5 rounded-full bg-[#D0D0D5]" />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <Glyph color={shuffle} d="M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3" />
            <Glyph color="#D0D0D5" d="M17 6v12M15 12L6 6v12z" flip />
            <span className="flex size-12 items-center justify-center rounded-full" style={{ background: play }}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" fill="#0B0B0C" />
              </svg>
            </span>
            <Glyph color="#D0D0D5" d="M7 6v12M9 12l9-6v12z" flip />
            <Glyph color={heart} d="M12 19s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.5C19 14.6 12 19 12 19z" />
          </div>
        </div>
      </div>
      <p aria-live="polite" className="text-sm text-muted">
        {mode === "one" && "Глаз сразу находит кнопку Play: на сером экране это единственное цветное пятно."}
        {mode === "none" && "Без акцента главное действие теряется среди остальных кнопок."}
        {mode === "many" && "Четыре ярких цвета спорят друг с другом. Непонятно, что здесь главное."}
      </p>
    </div>
  );
}

function Glyph({ d, color, flip }: { d: string; color: string; flip?: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d={d} />
    </svg>
  );
}
