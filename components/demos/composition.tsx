"use client";

import { useState } from "react";
import { RangeField } from "./controls";
import { Segmented } from "./typography";

/* ---------- Принципы гештальта ---------- */

type Mode = "none" | "proximity" | "similarity" | "region";

const TEXT: Record<Mode, { title: string; text: string; ui: string }> = {
  none: {
    title: "Без группировки",
    text: "Двенадцать одинаковых кругов на равном расстоянии. Мозг видит просто сетку — никаких групп.",
    ui: "Так выглядит экран, где все отступы одинаковые: непонятно, что к чему относится.",
  },
  proximity: {
    title: "Близость",
    text: "Сдвинули колонки ближе друг к другу парами — и вместо сетки видны две группы. Ничего не рисовали, только поменяли расстояния.",
    ui: "В интерфейсе: подпись поля стоит ближе к своему полю, чем к соседнему. Заголовок секции — ближе к своему списку, чем к предыдущему.",
  },
  similarity: {
    title: "Сходство",
    text: "Сетка та же, но покрасили каждую вторую колонку. Глаз видит колонки, а не строки.",
    ui: "В интерфейсе: все ссылки одного цвета, все выбранные чипы одинаково залиты. Одинаковое значит «одинаково работает».",
  },
  region: {
    title: "Общая область",
    text: "Подложка объединяет круги сильнее, чем расстояние. Даже равномерная сетка разбилась на строки.",
    ui: "В интерфейсе: карточки, секции настроек, плашки. Но если карточки внутри карточек — общая область перестаёт работать.",
  },
};

export function GestaltDemo() {
  const [mode, setMode] = useState<Mode>("none");

  const dots = Array.from({ length: 12 }, (_, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    let x = 40 + col * 56;
    const y = 36 + row * 56;
    if (mode === "proximity") x = 28 + col * 36 + (col >= 2 ? 72 : 0);
    const fill = mode === "similarity" && col % 2 === 1 ? "#E2683C" : "#6F4E37";
    return { i, x, y, row, fill };
  });

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Принцип"
        value={mode}
        options={[
          ["none", "Без групп"],
          ["proximity", "Близость"],
          ["similarity", "Сходство"],
          ["region", "Общая область"],
        ]}
        onChange={setMode}
      />
      <div className="grid gap-4 md:grid-cols-[1fr_260px]">
        <div className="canvas-bg rounded-xl p-4">
          <svg viewBox="0 0 280 184" className="mx-auto block w-full max-w-sm rounded-lg bg-white" aria-hidden="true">
            {mode === "region" &&
              [0, 1, 2].map((r) => (
                <rect key={r} x="12" y={12 + r * 56} width="256" height="48" rx="12" fill="#F5EBDD" />
              ))}
            {dots.map((d) => (
              <circle
                key={d.i}
                cx={d.x}
                cy={d.y}
                r="12"
                fill={d.fill}
                style={{ transition: "cx 400ms cubic-bezier(.2,.8,.2,1), fill 300ms" }}
              />
            ))}
          </svg>
        </div>
        <div aria-live="polite" className="flex flex-col gap-2 text-sm">
          <p className="font-semibold">{TEXT[mode].title}</p>
          <p className="text-muted">{TEXT[mode].text}</p>
          <p className="text-muted">{TEXT[mode].ui}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Тест прищуривания ---------- */

export function SquintTest() {
  const [blur, setBlur] = useState(0);
  return (
    <div className="flex flex-col gap-5">
      <RangeField label="Размытие — «прищурься»" value={blur} min={0} max={10} step={1} onChange={setBlur} />
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <figure className="flex flex-col items-center gap-2">
          <div className="canvas-bg flex w-full justify-center rounded-xl p-3">
            <div style={{ filter: `blur(${blur}px)` }} className="transition-[filter]">
              <ScreenBad />
            </div>
          </div>
          <figcaption className="text-sm text-muted">Версия А</figcaption>
        </figure>
        <figure className="flex flex-col items-center gap-2">
          <div className="canvas-bg flex w-full justify-center rounded-xl p-3">
            <div style={{ filter: `blur(${blur}px)` }} className="transition-[filter]">
              <ScreenGood />
            </div>
          </div>
          <figcaption className="text-sm text-muted">Версия Б</figcaption>
        </figure>
      </div>
      <p aria-live="polite" className="text-sm text-muted">
        {blur < 4
          ? "Подвинь ползунок вправо. Когда текст перестанет читаться, останутся только пятна — и станет видно, что на экране главное."
          : "В версии А пятна одинаковые: глаз не знает, куда смотреть. В версии Б видно фото, название и одну тёмную кнопку — порядок чтения понятен даже без текста."}
      </p>
    </div>
  );
}

function Mini({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[260px] w-[140px] flex-col gap-2 overflow-hidden rounded-[18px] bg-white p-2.5 text-[#1E1610] shadow-sm sm:w-[160px]">
      {children}
    </div>
  );
}

function ScreenBad() {
  return (
    <Mini>
      <div className="h-14 rounded-lg bg-[#E9DCCB]" />
      <p className="text-[10px] font-semibold">Капучино</p>
      <p className="text-[10px] font-semibold">230 ₽</p>
      <p className="text-[10px] font-semibold">Размер</p>
      <div className="flex gap-1">
        {["S", "M", "L"].map((s) => (
          <span key={s} className="flex-1 rounded bg-[#C8A27A] py-1 text-center text-[9px] text-white">
            {s}
          </span>
        ))}
      </div>
      <p className="text-[10px] font-semibold">Молоко</p>
      <div className="flex gap-1">
        {["Обычное", "Овсяное"].map((s) => (
          <span key={s} className="flex-1 rounded bg-[#C8A27A] py-1 text-center text-[9px] text-white">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-auto flex gap-1">
        <span className="flex-1 rounded bg-[#C8A27A] py-1.5 text-center text-[9px] text-white">В избранное</span>
        <span className="flex-1 rounded bg-[#C8A27A] py-1.5 text-center text-[9px] text-white">В корзину</span>
      </div>
    </Mini>
  );
}

function ScreenGood() {
  return (
    <Mini>
      <div className="h-24 rounded-xl bg-[#E9DCCB]" />
      <div>
        <p className="text-[13px] leading-4 font-bold">Капучино</p>
        <p className="text-[9px] text-[#6B5D52]">Эспрессо и молочная пена</p>
      </div>
      <div className="flex gap-1">
        {["S", "M", "L"].map((s, i) => (
          <span
            key={s}
            className={`flex-1 rounded border py-1 text-center text-[9px] ${
              i === 1 ? "border-[#1E1610] font-semibold" : "border-[#DDD5CC]"
            }`}
          >
            {s}
          </span>
        ))}
      </div>
      <div className="flex gap-1">
        {["Обычное", "Овсяное"].map((s, i) => (
          <span
            key={s}
            className={`flex-1 rounded border py-1 text-center text-[9px] ${
              i === 0 ? "border-[#1E1610] font-semibold" : "border-[#DDD5CC]"
            }`}
          >
            {s}
          </span>
        ))}
      </div>
      <div className="mt-auto rounded-lg bg-[#1E1610] py-2 text-center text-[10px] font-semibold text-white">
        В корзину · 230 ₽
      </div>
    </Mini>
  );
}
