"use client";

import { useId } from "react";

export function RangeField({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "px",
  onChange,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
  hint?: React.ReactNode;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <span className="text-sm text-muted tabular-nums">
          {value}
          {unit && ` ${unit}`}
          {hint}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

/** Кнопки-переключатели в одну строку: как Segmented, но с подписью над ними */
export function ChoiceField<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium" id={id}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="inline-flex flex-wrap self-start rounded-lg border border-border bg-surface p-0.5 text-sm"
      >
        {options.map(([v, text]) => (
          <button
            key={String(v)}
            type="button"
            role="radio"
            aria-checked={value === v}
            onClick={() => onChange(v)}
            className={`rounded-md px-3 py-1 transition-colors ${
              value === v ? "bg-bg font-medium text-fg shadow-sm" : "text-muted hover:text-fg"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Розовая подсветка отступов — как в Figma при наведении на Auto Layout */
export const SPACING_PINK = "rgba(242, 78, 160, 0.18)";
