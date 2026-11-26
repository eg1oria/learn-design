"use client";

import { useState } from "react";
import { ChoiceField, RangeField } from "./controls";

const PURPLE = "#9747FF"; // цвет компонентов в Figma

/* ---------- Main и Instance ---------- */

const COLORS = [
  { name: "Кофе", hex: "#6F4E37" },
  { name: "Терракота", hex: "#C2552F" },
  { name: "Графит", hex: "#1E1610" },
];

const DEFAULT_LABEL = "Button";

export function MainInstanceDemo() {
  const [color, setColor] = useState(COLORS[0].hex);
  const [radius, setRadius] = useState(12);
  const [labels, setLabels] = useState<string[]>(["В корзину", "Оплатить", "Повторить заказ"]);
  const [detached, setDetached] = useState(false);
  const [frozen, setFrozen] = useState<{ color: string; radius: number } | null>(null);

  const style = (i: number) => {
    const s = i === 2 && detached && frozen ? frozen : { color, radius };
    return { background: s.color, borderRadius: s.radius };
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-4 rounded-xl border border-border p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Diamond filled /> Главный компонент · Button
          </p>
          <div className="canvas-bg flex justify-center rounded-lg p-4">
            <span
              className="rounded-[inherit] px-5 py-2.5 text-sm font-medium text-white outline-1 outline-offset-4 transition-all"
              style={{ background: color, borderRadius: radius, outlineColor: PURPLE }}
            >
              {DEFAULT_LABEL}
            </span>
          </div>
          <ChoiceField
            label="Цвет (Fill)"
            value={color}
            options={COLORS.map((c) => [c.hex, c.name] as [string, string])}
            onChange={setColor}
          />
          <RangeField label="Скругление" value={radius} min={0} max={24} step={4} onChange={setRadius} />
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-border p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Diamond /> Экземпляры на экранах
          </p>
          <div className="canvas-bg flex flex-col gap-3 rounded-lg p-4">
            {labels.map((l, i) => (
              <div key={i} className="flex items-center gap-3">
                <span
                  className="flex-1 px-5 py-2.5 text-center text-sm font-medium text-white transition-all"
                  style={style(i)}
                >
                  {l || " "}
                </span>
                {i === 2 && detached && <span className="text-xs text-danger">Detached</span>}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            {labels.map((l, i) => (
              <label key={i} className="flex items-center gap-2 text-sm">
                <span className="w-24 shrink-0 text-muted">Текст #{i + 1}</span>
                <input
                  value={l}
                  onChange={(e) => setLabels((prev) => prev.map((v, j) => (j === i ? e.target.value : v)))}
                  maxLength={24}
                  className="h-8 w-full rounded-md border border-border bg-bg px-2 outline-none focus:border-accent"
                />
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setLabels([DEFAULT_LABEL, DEFAULT_LABEL, DEFAULT_LABEL])}
              className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted hover:text-fg"
            >
              Reset all changes
            </button>
            <button
              type="button"
              aria-pressed={detached}
              onClick={() => {
                setFrozen(detached ? null : { color, radius });
                setDetached((d) => !d);
              }}
              className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted hover:text-fg"
            >
              {detached ? "Вернуть связь" : "Detach третьей кнопки"}
            </button>
          </div>
        </div>
      </div>
      <p className="text-sm text-muted">
        Поменяй цвет или скругление у главного компонента — все экземпляры обновятся, но их тексты
        (overrides) останутся. Отвяжи третью кнопку и снова поменяй главный: она больше не слушается. В
        настоящей Figma Detach не отменить — связь пропадает навсегда.
      </p>
    </div>
  );
}

function Diamond({ filled }: { filled?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d="M7 1.5 12.5 7 7 12.5 1.5 7z"
        fill={filled ? PURPLE : "none"}
        stroke={PURPLE}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Варианты и свойства ---------- */

type BType = "Primary" | "Secondary" | "Ghost";
type BSize = "S" | "M" | "L";
type BState = "Default" | "Pressed" | "Disabled";

function buttonLook(type: BType, state: BState, size: BSize) {
  const pad = { S: "6px 12px", M: "10px 16px", L: "14px 20px" }[size];
  const font = { S: 12, M: 14, L: 16 }[size];
  let bg = "#6F4E37";
  let fg = "#FFFFFF";
  let border = "transparent";
  if (type === "Secondary") {
    bg = "#F5EBDD";
    fg = "#1E1610";
  }
  if (type === "Ghost") {
    bg = "transparent";
    fg = "#6F4E37";
    border = "#DDD5CC";
  }
  if (state === "Pressed") {
    bg = type === "Primary" ? "#4F3626" : type === "Secondary" ? "#E9DCCB" : "#F5EBDD";
  }
  if (state === "Disabled") {
    bg = type === "Ghost" ? "transparent" : "#ECE7E1";
    fg = "#A69C93";
    border = type === "Ghost" ? "#ECE7E1" : "transparent";
  }
  return { padding: pad, fontSize: font, background: bg, color: fg, border: `1px solid ${border}` };
}

function Btn({
  type,
  state,
  size,
  label,
  icon,
}: {
  type: BType;
  state: BState;
  size: BSize;
  label: string;
  icon: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-lg leading-none font-medium whitespace-nowrap"
      style={buttonLook(type, state, size)}
    >
      {icon && (
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M5 7h14l-1.5 11h-11z M9 7V5a3 3 0 0 1 6 0v2" strokeLinejoin="round" />
        </svg>
      )}
      {label || " "}
    </span>
  );
}

export function VariantsDemo() {
  const [type, setType] = useState<BType>("Primary");
  const [size, setSize] = useState<BSize>("M");
  const [state, setState] = useState<BState>("Default");
  const [icon, setIcon] = useState(true);
  const [label, setLabel] = useState("В корзину");

  const types: BType[] = ["Primary", "Secondary", "Ghost"];
  const states: BState[] = ["Default", "Pressed", "Disabled"];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-4 rounded-xl border border-border p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Diamond /> Button · свойства
          </p>
          <ChoiceField label="Type (Variant)" value={type} options={types.map((t) => [t, t] as [BType, string])} onChange={setType} />
          <ChoiceField
            label="Size (Variant)"
            value={size}
            options={[
              ["S", "S"],
              ["M", "M"],
              ["L", "L"],
            ]}
            onChange={setSize}
          />
          <ChoiceField label="State (Variant)" value={state} options={states.map((s) => [s, s] as [BState, string])} onChange={setState} />
          <label className="flex items-center justify-between gap-2 text-sm">
            <span className="font-medium">Icon (Boolean)</span>
            <input type="checkbox" checked={icon} onChange={(e) => setIcon(e.target.checked)} />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            <span className="font-medium">Label (Text)</span>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              maxLength={20}
              className="h-9 rounded-lg border border-border bg-bg px-3 outline-none focus:border-accent"
            />
          </label>
        </div>

        <div className="flex flex-col gap-4">
          <div className="canvas-bg flex h-28 items-center justify-center rounded-xl">
            <Btn type={type} state={state} size={size} label={label} icon={icon} />
          </div>
          <div>
            <p className="mb-2 text-sm text-muted">
              Набор вариантов (Component set) для размера {size}: Type × State
            </p>
            <div className="overflow-x-auto">
              <div
                className="inline-grid grid-cols-3 gap-3 rounded-xl border border-dashed bg-white p-4"
                style={{ borderColor: PURPLE }}
              >
                {types.map((t) =>
                  states.map((s) => {
                    const on = t === type && s === state;
                    return (
                      <button
                        key={`${t}-${s}`}
                        type="button"
                        onClick={() => {
                          setType(t);
                          setState(s);
                        }}
                        aria-label={`Type ${t}, State ${s}`}
                        aria-pressed={on}
                        className="flex items-center justify-center rounded-md p-1.5"
                        style={{ outline: on ? `2px solid ${PURPLE}` : "none", outlineOffset: 2 }}
                      >
                        <Btn type={t} state={s} size={size} label={label} icon={icon} />
                      </button>
                    );
                  }),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="text-sm text-muted">
        Три свойства-варианта дают 3 × 3 × 3 = 27 версий кнопки, но в экземпляре ты видишь не 27 кнопок, а
        три переключателя. Icon и Label не плодят варианты: это свойства Boolean и Text поверх них.
      </p>
    </div>
  );
}
