"use client";

import { useState } from "react";

type ZoneId = "layers" | "pages" | "canvas" | "toolbar" | "design" | "share";

const ZONES: Record<ZoneId, { title: string; en: string; text: string }> = {
  pages: {
    en: "Pages",
    title: "Страницы",
    text: "Вверху левой панели — страницы файла. Это отдельные холсты: удобно держать на одной странице черновики, на другой — чистовые экраны. В курсе мы заводим страницу на каждый урок.",
  },
  layers: {
    en: "Layers",
    title: "Слои",
    text: "Дерево всего, что лежит на странице. Вложенные слои сдвинуты вправо под родителем. Чем выше слой в списке, тем выше он лежит на холсте и перекрывает остальные.",
  },
  canvas: {
    en: "Canvas",
    title: "Холст",
    text: "Бесконечная рабочая область. На ней лежат фреймы — будущие экраны. Двигай холст, зажав пробел, масштабируй с ⌘/Ctrl и колесом мыши.",
  },
  toolbar: {
    en: "Toolbar",
    title: "Панель инструментов",
    text: "Внизу холста: Move (V), Frame (F), фигуры (R, O, L), Pen (P), Text (T), комментарии (C). У каждой кнопки есть горячая клавиша — запоминай их с первого дня.",
  },
  design: {
    en: "Design panel",
    title: "Панель свойств",
    text: "Справа — свойства выделенного слоя: положение X/Y, размеры W/H, скругление, заливка, обводка, текст. Ничего не выделено — здесь настройки страницы. Вкладка Prototype нужна для связей между экранами (модуль 11).",
  },
  share: {
    en: "Share & Present",
    title: "Поделиться и показать",
    text: "Справа вверху: аватары тех, кто сейчас в файле, кнопка Share (поделиться ссылкой) и Present (запустить прототип). Масштаб холста тоже здесь, в процентах.",
  },
};

export function FigmaUiMap() {
  const [active, setActive] = useState<ZoneId>("canvas");

  const zone = (id: ZoneId, className: string, children?: React.ReactNode) => {
    const on = active === id;
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => setActive(id)}
        className={`rounded-md border text-left transition-colors ${className} ${
          on
            ? "border-accent bg-accent-soft ring-2 ring-accent"
            : "border-border hover:border-border-strong"
        }`}
      >
        <span className="sr-only">{ZONES[id].title}</span>
        {children}
      </button>
    );
  };

  const info = ZONES[active];

  return (
    <div className="flex flex-col gap-4">
      <div
        className="grid h-72 grid-cols-[28%_1fr_28%] gap-1.5 rounded-xl border border-border bg-surface p-1.5 sm:h-80"
        aria-label="Схема интерфейса Figma"
      >
        {/* Левая панель */}
        <div className="flex flex-col gap-1.5">
          {zone(
            "pages",
            "relative flex h-16 flex-col bg-bg p-2",
            <span className="flex flex-col gap-1" aria-hidden="true">
              <Line w="70%" strong />
              <Line w="55%" />
              <Line w="60%" />
            </span>,
          )}
          {zone(
            "layers",
            "relative flex flex-1 flex-col bg-bg p-2",
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <Line w="80%" strong />
              <Line w="60%" indent />
              <Line w="55%" indent />
              <Line w="45%" indent2 />
              <Line w="50%" indent2 />
              <Line w="65%" indent />
            </span>,
          )}
        </div>

        {/* Холст */}
        <div className="relative">
          {zone(
            "canvas",
            "canvas-bg absolute inset-0",
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex h-[62%] w-[38%] -translate-x-1/2 -translate-y-[58%] flex-col gap-1 rounded-sm bg-white p-1.5 shadow-sm"
            >
              <span className="h-2 w-3/5 rounded-sm bg-neutral-300" />
              <span className="h-6 w-full rounded-sm bg-neutral-200" />
              <span className="h-6 w-full rounded-sm bg-neutral-200" />
              <span className="mt-auto h-3 w-full rounded-sm bg-neutral-400" />
            </span>,
          )}
          {zone(
            "toolbar",
            "absolute bottom-2 left-1/2 flex h-8 w-[78%] -translate-x-1/2 items-center justify-center gap-1 bg-bg px-1 shadow-sm",
            <span className="flex gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="size-3 rounded-sm bg-border-strong" />
              ))}
            </span>,
          )}
        </div>

        {/* Правая панель */}
        <div className="flex flex-col gap-1.5">
          {zone(
            "share",
            "relative flex h-10 items-center justify-end gap-1 bg-bg px-2",
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="size-3 rounded-full bg-border-strong" />
              <span className="h-3.5 w-7 rounded-sm bg-accent" />
            </span>,
          )}
          {zone(
            "design",
            "relative flex flex-1 flex-col bg-bg p-2",
            <span className="flex flex-col gap-2" aria-hidden="true">
              <Line w="50%" strong />
              <span className="grid grid-cols-2 gap-1">
                <span className="h-3 rounded-sm bg-surface-2" />
                <span className="h-3 rounded-sm bg-surface-2" />
                <span className="h-3 rounded-sm bg-surface-2" />
                <span className="h-3 rounded-sm bg-surface-2" />
              </span>
              <Line w="40%" strong />
              <span className="flex items-center gap-1">
                <span className="size-3 rounded-sm bg-[#6F4E37]" />
                <span className="h-3 flex-1 rounded-sm bg-surface-2" />
              </span>
              <Line w="45%" strong />
            </span>,
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Зоны интерфейса">
        {(Object.keys(ZONES) as ZoneId[]).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive(id)}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              active === id
                ? "border-accent bg-accent text-accent-fg"
                : "border-border text-muted hover:border-border-strong hover:text-fg"
            }`}
          >
            {ZONES[id].title}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="min-h-28 rounded-xl bg-surface p-4">
        <p className="font-semibold">
          {info.title} <span className="font-normal text-subtle">· {info.en}</span>
        </p>
        <p className="mt-1 text-muted">{info.text}</p>
      </div>
    </div>
  );
}

function Line({
  w,
  strong,
  indent,
  indent2,
}: {
  w: string;
  strong?: boolean;
  indent?: boolean;
  indent2?: boolean;
}) {
  return (
    <span
      className={`block h-1.5 rounded-full ${strong ? "bg-border-strong" : "bg-surface-2"}`}
      style={{ width: w, marginLeft: indent2 ? 16 : indent ? 8 : 0 }}
    />
  );
}
