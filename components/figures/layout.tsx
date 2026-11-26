"use client";

import { useState } from "react";
import { Segmented } from "../demos/typography";

const PINK = "rgba(242, 78, 160, 0.22)";
const PINK_TEXT = "#C2185B";

/* ---------- Шкала отступов ---------- */

const SCALE = [
  { v: 4, use: "иконка и подпись, мелкие зазоры" },
  { v: 8, use: "элементы внутри строки" },
  { v: 12, use: "строки внутри карточки" },
  { v: 16, use: "padding карточки, поля экрана" },
  { v: 24, use: "между карточками и группами" },
  { v: 32, use: "между секциями" },
  { v: 48, use: "крупные блоки лендинга" },
  { v: 64, use: "между разделами лендинга" },
];

export function SpacingScale() {
  return (
    <ul className="flex flex-col gap-2">
      {SCALE.map((s) => (
        <li key={s.v} className="grid grid-cols-[40px_72px_1fr] items-center gap-3 text-sm">
          <span className="font-semibold tabular-nums">{s.v}</span>
          <span className="flex h-4 items-center">
            <span className="h-4 rounded-sm" style={{ width: s.v, background: PINK, outline: `1px solid ${PINK_TEXT}33` }} />
          </span>
          <span className="text-muted">{s.use}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Внутри меньше, чем снаружи ---------- */

function MiniCards({ inner, outer }: { inner: number; outer: number }) {
  return (
    <div className="flex flex-col rounded-xl bg-[#F5F1EC] p-2" style={{ gap: outer }}>
      {[0, 1].map((i) => (
        <div key={i} className="flex flex-col rounded-lg bg-white p-2 text-[#1E1610]" style={{ gap: inner }}>
          <span className="h-2.5 w-2/3 rounded-sm bg-[#1E1610]" />
          <span className="h-2 w-full rounded-sm bg-[#C9BFB4]" />
          <span className="h-2 w-1/3 rounded-sm bg-[#6F4E37]" />
        </div>
      ))}
    </div>
  );
}

export function InnerOuter() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="flex flex-col gap-2 rounded-xl border border-border p-3">
        <div className="canvas-bg rounded-lg p-3">
          <MiniCards inner={16} outer={6} />
        </div>
        <p className="text-sm font-medium text-danger">Внутри 16, снаружи 6</p>
        <p className="text-sm text-muted">Строки отдаляются друг от друга, а карточки слипаются.</p>
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-border p-3">
        <div className="canvas-bg rounded-lg p-3">
          <MiniCards inner={6} outer={16} />
        </div>
        <p className="text-sm font-medium text-success">Внутри 6, снаружи 16</p>
        <p className="text-sm text-muted">Каждая карточка — цельная группа, границы между ними ясны.</p>
      </div>
    </div>
  );
}

/* ---------- Анатомия колоночной сетки ---------- */

export function GridAnatomy() {
  return (
    <div className="canvas-bg flex justify-center rounded-xl p-4">
      <div className="relative w-full max-w-[393px]">
        <div className="relative h-44 overflow-hidden rounded-2xl bg-white">
          <div className="absolute inset-0 grid grid-cols-4 gap-x-4 px-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="bg-[rgba(255,0,0,0.1)]" />
            ))}
          </div>
          <div className="absolute top-14 right-4 left-4 h-16 rounded-xl bg-[#6F4E37]/90" />
        </div>
        <div className="mt-2 grid grid-cols-[16px_1fr_16px_1fr_16px_1fr_16px_1fr_16px] text-center text-[10px] text-muted sm:text-xs">
          <span className="col-span-1 font-medium" style={{ color: PINK_TEXT }}>M</span>
          <span>колонка</span>
          <span className="font-medium" style={{ color: PINK_TEXT }}>G</span>
          <span>колонка</span>
          <span className="font-medium" style={{ color: PINK_TEXT }}>G</span>
          <span>колонка</span>
          <span className="font-medium" style={{ color: PINK_TEXT }}>G</span>
          <span>колонка</span>
          <span className="font-medium" style={{ color: PINK_TEXT }}>M</span>
        </div>
        <p className="mt-2 text-center text-xs text-subtle">M — margin 16, G — gutter 16. Баннер растянут на 4 колонки.</p>
      </div>
    </div>
  );
}

/* ---------- Разбор: список настроек iOS ---------- */

export function IosList() {
  const [show, setShow] = useState(true);
  const rows = ["Авиарежим", "Wi‑Fi", "Bluetooth", "Сотовая связь"];
  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Показать размеры"
        value={show ? "on" : "off"}
        options={[
          ["on", "С размерами"],
          ["off", "Без размеров"],
        ]}
        onChange={(v) => setShow(v === "on")}
      />
      <div className="canvas-bg flex justify-center rounded-xl p-4">
        <div className="relative w-full max-w-[340px] rounded-[28px] bg-[#F2F2F7] py-5 text-[#111]">
          <p className="mb-3 px-4 text-2xl font-bold">Настройки</p>
          <div className="relative mx-4 overflow-hidden rounded-xl bg-white">
            {rows.map((r, i) => (
              <div key={r} className="relative flex h-11 items-center gap-3 pl-3">
                <span className="size-7 shrink-0 rounded-md" style={{ background: ["#F09A37", "#3478F6", "#3478F6", "#65C466"][i] }} />
                <span className={`flex h-full flex-1 items-center text-[15px] ${i < rows.length - 1 ? "border-b border-[#E5E5EA]" : ""}`}>
                  {r}
                </span>
                {show && i === 0 && (
                  <span
                    className="absolute top-0 right-2 flex h-11 items-center px-1 text-[10px] font-semibold"
                    style={{ background: PINK, color: PINK_TEXT }}
                  >
                    44 pt
                  </span>
                )}
              </div>
            ))}
          </div>
          {show && (
            <>
              <span
                className="absolute top-[68px] left-0 flex h-[176px] w-4 items-center justify-center text-[9px] font-semibold [writing-mode:vertical-rl]"
                style={{ background: PINK, color: PINK_TEXT }}
              >
                16
              </span>
              <span
                className="absolute top-[68px] right-0 flex h-[176px] w-4 items-center justify-center text-[9px] font-semibold [writing-mode:vertical-rl]"
                style={{ background: PINK, color: PINK_TEXT }}
              >
                16
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Порядок чтения: F и Z ---------- */

export function ReadingOrder() {
  const [mode, setMode] = useState<"f" | "z">("f");
  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Траектория"
        value={mode}
        options={[
          ["f", "F — списки и текст"],
          ["z", "Z — простой экран"],
        ]}
        onChange={setMode}
      />
      <div className="canvas-bg flex justify-center rounded-xl p-4">
        <div className="relative h-64 w-48 overflow-hidden rounded-[22px] bg-white p-3" aria-hidden="true">
          {mode === "f" ? (
            <div className="flex flex-col gap-2.5">
              <span className="h-3 w-2/3 rounded-sm bg-[#1E1610]" />
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="size-7 shrink-0 rounded-md bg-[#E9DCCB]" />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="h-2 w-3/4 rounded-sm bg-[#4A4038]" />
                    <span className="h-1.5 w-full rounded-sm bg-[#D8D0C7]" />
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="h-3 w-12 rounded-sm bg-[#1E1610]" />
                <span className="size-5 rounded-full bg-[#E9DCCB]" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="h-16 w-full rounded-lg bg-[#E9DCCB]" />
                <span className="h-2 w-2/3 rounded-sm bg-[#4A4038]" />
              </div>
              <div className="flex items-center justify-between">
                <span className="h-2 w-16 rounded-sm bg-[#D8D0C7]" />
                <span className="h-7 w-20 rounded-lg bg-[#6F4E37]" />
              </div>
            </div>
          )}
          <svg viewBox="0 0 192 256" className="absolute inset-0 h-full w-full">
            <path
              d={mode === "f" ? "M20 22 H150 M20 22 V60 H120 M20 60 V230" : "M20 20 H170 L20 236 H170"}
              fill="none"
              stroke="#2B59C3"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="6 6"
              opacity="0.85"
            />
          </svg>
        </div>
      </div>
      <p className="text-sm text-muted">
        {mode === "f"
          ? "По спискам и текстам глаз идёт буквой F: читает начало первых строк, а дальше скользит по левому краю. Поэтому главное слово ставят в начало строки."
          : "На простом экране с малым количеством элементов взгляд идёт буквой Z: логотип → верх справа → по диагонали к центру → низ справа. Туда и ставят главную кнопку."}
      </p>
    </div>
  );
}

/* ---------- Разбор: главный экран такси ---------- */

export function FocalPoint() {
  const [show, setShow] = useState(true);
  const badge = (n: number, cls: string) =>
    show ? (
      <span
        className={`absolute flex size-5 items-center justify-center rounded-full bg-[#2B59C3] text-[11px] font-semibold text-white ${cls}`}
        aria-hidden="true"
      >
        {n}
      </span>
    ) : null;

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Порядок чтения"
        value={show ? "on" : "off"}
        options={[
          ["on", "Показать порядок"],
          ["off", "Скрыть"],
        ]}
        onChange={(v) => setShow(v === "on")}
      />
      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <div className="canvas-bg flex justify-center rounded-xl p-4">
          <div className="relative h-[380px] w-[220px] overflow-hidden rounded-[28px] bg-[#E8EEF0]" aria-hidden="true">
            <svg viewBox="0 0 220 380" className="absolute inset-0">
              <path d="M-10 90 L230 140 M40 -10 L90 400 M-10 260 L230 210 M150 -10 L170 400" stroke="#fff" strokeWidth="10" />
              <path d="M-10 90 L230 140 M40 -10 L90 400" stroke="#F6E7B6" strokeWidth="4" />
            </svg>
            <span className="absolute top-[150px] left-[100px] size-4 rounded-full border-4 border-white bg-[#2B59C3] shadow" />
            {badge(2, "top-[128px] left-[122px]")}
            <div className="absolute right-0 bottom-0 left-0 rounded-t-[22px] bg-white p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
              <div className="relative flex h-11 items-center rounded-xl bg-[#F2F2F2] px-3 text-[15px] font-semibold text-[#111]">
                Куда?
                {badge(1, "-top-2 -right-2")}
              </div>
              <div className="relative mt-2 flex gap-1.5">
                {["Дом", "Работа", "Зерно"].map((t) => (
                  <span key={t} className="rounded-lg bg-[#F2F2F2] px-2 py-1 text-[11px] text-[#555]">
                    {t}
                  </span>
                ))}
                {badge(3, "-top-2 right-0")}
              </div>
            </div>
          </div>
        </div>
        <ol className="flex flex-col gap-3 text-sm">
          <li>
            <span className="font-semibold">1 · Поле «Куда?»</span>{" "}
            <span className="text-muted">Единственный крупный контрастный элемент в нижней части экрана — там, куда достаёт большой палец.</span>
          </li>
          <li>
            <span className="font-semibold">2 · Где я.</span>{" "}
            <span className="text-muted">Точка на карте — второй уровень. Карта спокойная, без ярких деталей.</span>
          </li>
          <li>
            <span className="font-semibold">3 · Быстрые адреса.</span>{" "}
            <span className="text-muted">Мелкие и серые: помогают, но не спорят с главным полем.</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
