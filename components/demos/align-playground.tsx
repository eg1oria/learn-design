"use client";

import { useState } from "react";
import {
  AlignBottomIcon,
  AlignHCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  AlignTopIcon,
  AlignVCenterIcon,
  DistributeHIcon,
  ResetIcon,
} from "../icons";

type Shape = { id: string; kind: "rect" | "circle" | "pill"; x: number; y: number; w: number; h: number };

const W = 360;
const H = 200;

const INITIAL: Shape[] = [
  { id: "a", kind: "rect", x: 28, y: 40, w: 64, h: 64 },
  { id: "b", kind: "circle", x: 128, y: 92, w: 56, h: 56 },
  { id: "c", kind: "pill", x: 236, y: 24, w: 96, h: 40 },
];

const NAMES: Record<string, string> = { a: "Квадрат", b: "Круг", c: "Плашка" };

type Op = "left" | "hcenter" | "right" | "top" | "vcenter" | "bottom";

export function AlignPlayground() {
  const [shapes, setShapes] = useState(INITIAL);
  const [selected, setSelected] = useState<string[]>(["a", "b", "c"]);
  const [message, setMessage] = useState("Выделены все три фигуры. Попробуй выровнять их по верху.");

  const sel = shapes.filter((s) => selected.includes(s.id));
  const bounds =
    sel.length === 0
      ? null
      : {
          x: Math.min(...sel.map((s) => s.x)),
          y: Math.min(...sel.map((s) => s.y)),
          r: Math.max(...sel.map((s) => s.x + s.w)),
          b: Math.max(...sel.map((s) => s.y + s.h)),
        };

  function align(op: Op) {
    if (!bounds) return;
    // Один объект выравнивается относительно фрейма, несколько — относительно рамки выделения
    const t = sel.length === 1 ? { x: 0, y: 0, r: W, b: H } : bounds;
    setShapes((prev) =>
      prev.map((s) => {
        if (!selected.includes(s.id)) return s;
        switch (op) {
          case "left":
            return { ...s, x: t.x };
          case "right":
            return { ...s, x: t.r - s.w };
          case "hcenter":
            return { ...s, x: Math.round((t.x + t.r) / 2 - s.w / 2) };
          case "top":
            return { ...s, y: t.y };
          case "bottom":
            return { ...s, y: t.b - s.h };
          case "vcenter":
            return { ...s, y: Math.round((t.y + t.b) / 2 - s.h / 2) };
        }
      }),
    );
    setMessage(
      sel.length === 1
        ? "Выделен один объект — он выровнялся относительно фрейма."
        : "Несколько объектов выравниваются относительно общей рамки выделения.",
    );
  }

  function distribute() {
    if (sel.length < 3) {
      setMessage("Для распределения нужно выделить минимум три объекта.");
      return;
    }
    const sorted = [...sel].sort((p, q) => p.x - q.x);
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    const inner = sorted.reduce((sum, s) => sum + s.w, 0);
    const gap = (last.x + last.w - first.x - inner) / (sorted.length - 1);
    let cursor = first.x;
    const xs: Record<string, number> = {};
    sorted.forEach((s) => {
      xs[s.id] = Math.round(cursor);
      cursor += s.w + gap;
    });
    setShapes((prev) => prev.map((s) => (s.id in xs ? { ...s, x: xs[s.id] } : s)));
    setMessage(`Промежутки между объектами стали одинаковыми: ${Math.round(gap)} px.`);
  }

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  }

  // Горизонтальные промежутки между соседями слева направо
  const ordered = [...shapes].sort((p, q) => p.x - q.x);
  const gaps = ordered.slice(1).map((s, i) => Math.round(s.x - (ordered[i].x + ordered[i].w)));

  const tools: { op: Op; label: string; Icon: typeof AlignLeftIcon }[] = [
    { op: "left", label: "По левому краю", Icon: AlignLeftIcon },
    { op: "hcenter", label: "По центру по горизонтали", Icon: AlignHCenterIcon },
    { op: "right", label: "По правому краю", Icon: AlignRightIcon },
    { op: "top", label: "По верху", Icon: AlignTopIcon },
    { op: "vcenter", label: "По середине по вертикали", Icon: AlignVCenterIcon },
    { op: "bottom", label: "По низу", Icon: AlignBottomIcon },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div
        role="toolbar"
        aria-label="Выравнивание"
        className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-surface p-1"
      >
        {tools.map(({ op, label, Icon }) => (
          <button
            key={op}
            type="button"
            onClick={() => align(op)}
            disabled={sel.length === 0}
            title={label}
            aria-label={label}
            className="flex size-9 items-center justify-center rounded-lg text-fg transition-colors hover:bg-bg disabled:opacity-40"
          >
            <Icon size={18} />
          </button>
        ))}
        <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />
        <button
          type="button"
          onClick={distribute}
          title="Распределить по горизонтали"
          aria-label="Распределить по горизонтали"
          className="flex size-9 items-center justify-center rounded-lg text-fg transition-colors hover:bg-bg"
        >
          <DistributeHIcon size={18} />
        </button>
        <button
          type="button"
          onClick={() => {
            setShapes(INITIAL);
            setSelected(["a", "b", "c"]);
            setMessage("Фигуры снова разбросаны.");
          }}
          className="ml-auto flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-bg hover:text-fg"
        >
          <ResetIcon size={16} />
          Сбросить
        </button>
      </div>

      <div className="canvas-bg rounded-xl p-3">
        <p className="mb-1 text-xs font-medium text-subtle">Frame · 360 × 200</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full rounded-sm bg-white"
          role="group"
          aria-label="Фрейм с фигурами. Нажми на фигуру, чтобы выделить её или снять выделение."
        >
          {shapes.map((s) => {
            const on = selected.includes(s.id);
            return (
              <g
                key={s.id}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={`${NAMES[s.id]}${on ? ", выделено" : ""}`}
                onClick={() => toggle(s.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(s.id);
                  }
                }}
                style={{
                  transform: `translate(${s.x}px, ${s.y}px)`,
                  transition: "transform 350ms cubic-bezier(.2,.8,.2,1)",
                  cursor: "pointer",
                  outline: "none",
                }}
                className="group"
              >
                {s.kind === "circle" ? (
                  <circle cx={s.w / 2} cy={s.h / 2} r={s.w / 2} fill="#C8A27A" />
                ) : (
                  <rect
                    width={s.w}
                    height={s.h}
                    rx={s.kind === "pill" ? s.h / 2 : 8}
                    fill={s.kind === "pill" ? "#6F4E37" : "#E7D6C3"}
                  />
                )}
                <rect
                  x={-2}
                  y={-2}
                  width={s.w + 4}
                  height={s.h + 4}
                  fill="none"
                  stroke={on ? "#2B59C3" : "transparent"}
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                  className="group-focus-visible:stroke-[#2B59C3]"
                />
              </g>
            );
          })}
          {bounds && sel.length > 1 && (
            <rect
              x={bounds.x - 6}
              y={bounds.y - 6}
              width={bounds.r - bounds.x + 12}
              height={bounds.b - bounds.y + 12}
              fill="none"
              stroke="#2B59C3"
              strokeDasharray="4 3"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              pointerEvents="none"
              style={{ transition: "all 350ms cubic-bezier(.2,.8,.2,1)" }}
            />
          )}
        </svg>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
        <p aria-live="polite" className="text-muted">
          {message}
        </p>
        <p className="text-sm text-subtle tabular-nums">
          Промежутки:{" "}
          {gaps.map((g, i) => (
            <span key={i} className={g < 0 ? "text-warning" : "text-fg"}>
              {i > 0 ? " · " : ""}
              {g < 0 ? "перекрытие" : `${g} px`}
            </span>
          ))}
        </p>
      </div>
      <p className="text-sm text-subtle">
        Нажми на фигуру, чтобы снять или вернуть выделение. Выдели одну фигуру и выровняй её — она
        встанет относительно фрейма.
      </p>
    </div>
  );
}
