"use client";

import { useId, useState } from "react";
import { contrastRatio, formatRatio, hslToHex } from "@/lib/color";

const STEPS = [
  { name: "50", l: 97 },
  { name: "100", l: 93 },
  { name: "200", l: 85 },
  { name: "300", l: 74 },
  { name: "400", l: 62 },
  { name: "500", l: 50 },
  { name: "600", l: 41 },
  { name: "700", l: 33 },
  { name: "800", l: 25 },
  { name: "900", l: 17 },
];

export function PaletteBuilder() {
  const [hue, setHue] = useState(25);
  const [sat, setSat] = useState(38);
  const scale = STEPS.map((s) => ({ ...s, hex: hslToHex({ h: hue, s: sat, l: s.l }) }));
  const pick = (name: string) => scale.find((s) => s.name === name)!.hex;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Оттенок, Hue" value={hue} min={0} max={359} unit="°" onChange={setHue} hue />
        <Slider label="Насыщенность, Saturation" value={sat} min={0} max={100} unit="%" onChange={setSat} />
      </div>

      <ol className="grid grid-cols-5 gap-1.5 sm:grid-cols-10" aria-label="Шкала оттенков">
        {scale.map((s) => {
          const onWhite = contrastRatio("#FFFFFF", s.hex);
          const onBlack = contrastRatio("#111111", s.hex);
          const textColor = onWhite >= onBlack ? "#FFFFFF" : "#111111";
          const best = Math.max(onWhite, onBlack);
          return (
            <li key={s.name} className="flex flex-col gap-1">
              <div
                className="flex h-16 flex-col justify-between rounded-lg p-1.5 text-[11px] leading-tight font-medium"
                style={{ background: s.hex, color: textColor }}
              >
                <span>{s.name}</span>
                <span className="opacity-90">Aa</span>
              </div>
              <span className="text-[11px] text-subtle tabular-nums">{s.hex}</span>
              <span className="sr-only">
                Светлота {s.l}%. Лучший текст: {textColor === "#FFFFFF" ? "белый" : "чёрный"},
                контраст {formatRatio(best)}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl p-5" style={{ background: pick("50") }}>
          <p className="text-xs font-medium" style={{ color: pick("700") }}>
            Акция недели
          </p>
          <p className="mt-1 text-xl font-semibold" style={{ color: pick("900") }}>
            Второй капучино за полцены
          </p>
          <p className="mt-1 text-sm" style={{ color: pick("700") }}>
            До воскресенья в любой кофейне «Зерно».
          </p>
          <span
            className="mt-4 inline-block rounded-lg px-4 py-2 text-sm font-medium text-white"
            style={{ background: pick("600") }}
          >
            Заказать
          </span>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted">
          <p>
            Каждый шаг шкалы — это <strong className="text-fg">один и тот же оттенок</strong>, у
            которого меняется только светлота (L). Поэтому все цвета выглядят родственными.
          </p>
          <p>
            Карточка слева собрана только из этой шкалы: фон 50, текст 700 и 900, кнопка 600.
            Белый текст на кнопке: контраст{" "}
            <strong className="text-fg tabular-nums">
              {formatRatio(contrastRatio("#FFFFFF", pick("600")))}
            </strong>
            {contrastRatio("#FFFFFF", pick("600")) >= 4.5 ? " — проходит AA." : " — мало, возьми шаг темнее."}
          </p>
          <p>Покрути оттенок: синий, зелёный, красный. Логика шкалы не меняется.</p>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  unit,
  onChange,
  hue,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
  hue?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <span className="text-sm text-muted tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
      {hue && (
        <div
          aria-hidden="true"
          className="h-1.5 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, hsl(0 60% 50%), hsl(60 60% 50%), hsl(120 60% 45%), hsl(180 60% 45%), hsl(240 60% 55%), hsl(300 60% 50%), hsl(360 60% 50%))",
          }}
        />
      )}
    </div>
  );
}
