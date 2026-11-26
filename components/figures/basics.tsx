"use client";

import { useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "../icons";
import { Segmented } from "../demos/typography";

/* ---------- Порядок слоёв ---------- */

type L = { id: string; name: string };
const START: L[] = [
  { id: "label", name: "Text «Новинка»" },
  { id: "circle", name: "Ellipse" },
  { id: "card", name: "Rectangle" },
];

export function LayersOrder() {
  const [layers, setLayers] = useState(START);
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= layers.length) return;
    const next = [...layers];
    [next[i], next[j]] = [next[j], next[i]];
    setLayers(next);
  };
  // в Figma верхний слой списка рисуется последним, то есть поверх остальных
  const paintOrder = [...layers].reverse();

  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_240px]">
      <div className="canvas-bg relative h-48 overflow-hidden rounded-xl" aria-hidden="true">
        {paintOrder.map((l) => {
          if (l.id === "card")
            return (
              <div
                key={l.id}
                className="absolute top-8 left-1/2 h-28 w-40 -translate-x-[60%] rounded-xl bg-[#6F4E37]"
              />
            );
          if (l.id === "circle")
            return (
              <div
                key={l.id}
                className="absolute top-14 left-1/2 size-24 translate-x-[-5%] rounded-full bg-[#E3B778]"
              />
            );
          return (
            <div
              key={l.id}
              className="absolute top-20 left-1/2 -translate-x-[55%] rounded-md bg-white px-3 py-1.5 text-sm font-semibold text-[#1E1610] shadow-sm"
            >
              Новинка
            </div>
          );
        })}
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-subtle">Layers</p>
        <ol className="flex flex-col gap-1">
          {layers.map((l, i) => (
            <li
              key={l.id}
              className="flex items-center justify-between rounded-lg border border-border bg-bg py-1 pr-1 pl-3 text-sm"
            >
              <span>{l.name}</span>
              <span className="flex">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label={`Поднять «${l.name}» выше`}
                  className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-fg disabled:opacity-30"
                >
                  <ChevronUpIcon />
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === layers.length - 1}
                  aria-label={`Опустить «${l.name}» ниже`}
                  className="flex size-8 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-fg disabled:opacity-30"
                >
                  <ChevronDownIcon />
                </button>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-sm text-muted">
          Подними «Rectangle» наверх — он закроет остальное.
        </p>
      </div>
    </div>
  );
}

/* ---------- Вложенные фреймы: карточка товара ---------- */

export function FrameNesting() {
  const [show, setShow] = useState(true);
  const box = (extra: string) =>
    show ? `relative outline-1 outline-offset-2 outline-dashed outline-[#2B59C3] ${extra}` : extra;
  const tag = (name: string) =>
    show ? (
      <span className="absolute -top-[22px] left-0 rounded-sm bg-[#2B59C3] px-1 text-[10px] leading-4 font-medium text-white">
        {name}
      </span>
    ) : null;

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Показать фреймы"
        value={show ? "on" : "off"}
        options={[
          ["on", "Фреймы видны"],
          ["off", "Как видит пользователь"],
        ]}
        onChange={(v) => setShow(v === "on")}
      />
      <div className="grid gap-4 md:grid-cols-[1fr_240px]">
        <div className="canvas-bg flex justify-center rounded-xl px-4 pt-8 pb-6">
          <div className={box("w-56 rounded-2xl bg-white p-3 shadow-sm")}>
            {tag("Card")}
            <div className={box("h-32 rounded-xl bg-[#EFE6DA]")}>{tag("Image")}</div>
            <div className={box("mt-7 flex flex-col gap-1")}>
              {tag("Info")}
              <p className="text-lg font-bold text-[#1E1610]">1 290 ₽</p>
              <p className="text-sm text-[#4A4038]">Кофе в зёрнах «Эфиопия», 250 г</p>
              <p className="text-xs text-[#6B5D52]">4,8 · 312 отзывов</p>
            </div>
            <div
              className={box(
                "mt-7 rounded-lg bg-[#6F4E37] py-2 text-center text-sm font-medium text-white",
              )}
            >
              {tag("Button")}В корзину
            </div>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium text-subtle">Layers</p>
          <ul className="flex flex-col gap-1 text-sm">
            {[
              ["Card", 0],
              ["Image", 1],
              ["Info", 1],
              ["Price", 2],
              ["Title", 2],
              ["Rating", 2],
              ["Button", 1],
              ["Label", 2],
            ].map(([name, depth]) => (
              <li
                key={name as string}
                className="flex items-center gap-2 rounded-md py-0.5"
                style={{ paddingLeft: (depth as number) * 16 }}
              >
                <span
                  className={`size-2.5 rounded-[3px] ${
                    depth === 2 ? "bg-border-strong" : "border border-accent"
                  }`}
                  aria-hidden="true"
                />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Иконка из простых фигур ---------- */

export function ShapesToIcon() {
  const [apart, setApart] = useState(false);
  const t = (dx: number) => ({
    transform: apart ? `translateX(${dx}px)` : "translateX(0)",
    transition: "transform 450ms cubic-bezier(.2,.8,.2,1)",
  });

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Режим"
        value={apart ? "apart" : "together"}
        options={[
          ["together", "Иконка"],
          ["apart", "Разобрать на фигуры"],
        ]}
        onChange={(v) => setApart(v === "apart")}
      />
      <div className="canvas-bg rounded-xl p-4">
        <svg viewBox="-150 -10 300 120" className="mx-auto block h-44 w-full max-w-md" aria-hidden="true">
          <g style={t(-95)}>
            <rect x="-40" y="10" width="80" height="80" rx="24" fill="none" stroke="#1E1610" strokeWidth="8" />
          </g>
          <g style={t(0)}>
            <circle cx="0" cy="50" r="19" fill="none" stroke="#1E1610" strokeWidth="8" />
          </g>
          <g style={t(85)}>
            <circle cx="22" cy="29" r="5" fill="#1E1610" />
          </g>
        </svg>
        <div
          className="mt-2 grid grid-cols-3 text-center text-xs text-muted transition-opacity duration-300"
          style={{ opacity: apart ? 1 : 0 }}
          aria-hidden={!apart}
        >
          <span>Rectangle 80×80, radius 24</span>
          <span>Ellipse 38×38</span>
          <span>Ellipse 10×10</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Группа и фрейм ---------- */

export function GroupVsFrame() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-border p-4">
        <p className="font-semibold">Group</p>
        <p className="mb-4 text-sm text-muted">Рамка всегда облегает содержимое</p>
        <div className="canvas-bg flex h-40 items-center justify-center rounded-lg">
          <div className="relative outline-1 outline-offset-4 outline-dashed outline-[#2B59C3]">
            <div className="flex items-end gap-2">
              <div className="size-12 rounded-full bg-[#E3B778]" />
              <div className="h-16 w-10 rounded-md bg-[#6F4E37]" />
            </div>
          </div>
        </div>
        <ul className="mt-3 flex flex-col gap-1 text-sm text-muted">
          <li>Нет своего фона, скругления, обводки</li>
          <li>Подходит, чтобы склеить детали иконки</li>
        </ul>
      </div>
      <div className="rounded-xl border border-border p-4">
        <p className="font-semibold">Frame</p>
        <p className="mb-4 text-sm text-muted">Свой размер, фон и обрезка (Clip content)</p>
        <div className="canvas-bg flex h-40 items-center justify-center rounded-lg">
          <div className="relative h-24 w-36 overflow-hidden rounded-xl bg-white outline-1 outline-offset-0 outline-[#2B59C3]">
            <div className="absolute -right-6 -bottom-6 size-20 rounded-full bg-[#E3B778]" />
            <div className="absolute top-3 left-3 h-3 w-16 rounded-sm bg-[#6F4E37]" />
          </div>
        </div>
        <ul className="mt-3 flex flex-col gap-1 text-sm text-muted">
          <li>Круг обрезан по краю фрейма</li>
          <li>Основа экранов, карточек, кнопок</li>
        </ul>
      </div>
    </div>
  );
}
