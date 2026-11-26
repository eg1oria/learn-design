"use client";

import { useState } from "react";
import { ChoiceField, RangeField, SPACING_PINK } from "./controls";

/* ---------- Песочница Auto Layout ---------- */

type Dir = "horizontal" | "vertical" | "wrap";
type Sizing = "hug" | "fixed";

const ITEMS = ["Эспрессо", "Капучино", "Раф", "Латте", "Какао", "Матча"];
const ALIGN = ["start", "center", "end"] as const;
const ALIGN_LABEL = ["слева", "по центру", "справа"];
const VALIGN_LABEL = ["сверху", "по середине", "снизу"];

export function AutoLayoutDemo() {
  const [dir, setDir] = useState<Dir>("horizontal");
  const [gap, setGap] = useState(8);
  const [padding, setPadding] = useState(16);
  const [count, setCount] = useState(3);
  const [width, setWidth] = useState<Sizing>("fixed");
  const [height, setHeight] = useState<Sizing>("fixed");
  const [align, setAlign] = useState<[number, number]>([0, 0]); // [row, col]
  const [showSpacing, setShowSpacing] = useState(true);

  const horizontal = dir !== "vertical";
  const [row, col] = align;
  const justify = horizontal ? ALIGN[col] : ALIGN[row];
  const items = horizontal ? ALIGN[row] : ALIGN[col];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <ChoiceField
          label="Direction"
          value={dir}
          options={[
            ["vertical", "↓ Vertical"],
            ["horizontal", "→ Horizontal"],
            ["wrap", "↩ Wrap"],
          ]}
          onChange={setDir}
        />
        <div className="flex flex-wrap gap-6">
          <ChoiceField
            label="Ширина"
            value={width}
            options={[
              ["hug", "Hug"],
              ["fixed", "Fixed"],
            ]}
            onChange={setWidth}
          />
          <ChoiceField
            label="Высота"
            value={height}
            options={[
              ["hug", "Hug"],
              ["fixed", "Fixed"],
            ]}
            onChange={setHeight}
          />
        </div>
        <RangeField label="Gap" value={gap} min={0} max={32} step={4} onChange={setGap} />
        <RangeField label="Padding" value={padding} min={0} max={32} step={4} onChange={setPadding} />
      </div>

      <div className="flex flex-wrap items-end gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Выравнивание</span>
          <div className="grid grid-cols-3 gap-1 rounded-lg border border-border bg-surface p-1" role="group" aria-label="Выравнивание содержимого">
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const on = row === r && col === c;
                return (
                  <button
                    key={`${r}${c}`}
                    type="button"
                    aria-pressed={on}
                    aria-label={`${VALIGN_LABEL[r]}, ${ALIGN_LABEL[c]}`}
                    onClick={() => setAlign([r, c])}
                    className="flex size-7 items-center justify-center rounded-md hover:bg-bg"
                  >
                    <span className={`rounded-full ${on ? "size-2.5 bg-accent" : "size-1.5 bg-border-strong"}`} />
                  </button>
                );
              }),
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Элементы: {count}</span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setCount((n) => Math.max(1, n - 1))}
              className="h-9 rounded-lg border border-border px-3 text-sm hover:bg-surface"
              aria-label="Убрать элемент"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setCount((n) => Math.min(ITEMS.length, n + 1))}
              className="h-9 rounded-lg border border-border px-3 text-sm hover:bg-surface"
              aria-label="Добавить элемент"
            >
              +
            </button>
          </div>
        </div>
        <label className="flex h-9 items-center gap-2 text-sm">
          <input type="checkbox" checked={showSpacing} onChange={(e) => setShowSpacing(e.target.checked)} />
          Подсветить отступы
        </label>
      </div>

      <div className="canvas-bg flex min-h-72 items-center justify-center overflow-hidden rounded-xl p-4">
        <div
          className="flex rounded-2xl bg-white outline-1 outline-[#2B59C3] transition-all duration-300"
          style={{
            flexDirection: horizontal ? "row" : "column",
            flexWrap: dir === "wrap" ? "wrap" : "nowrap",
            gap,
            padding,
            justifyContent: justify,
            alignItems: items,
            alignContent: dir === "wrap" ? ALIGN[row] : undefined,
            width: width === "fixed" ? "min(100%, 340px)" : "fit-content",
            maxWidth: "100%",
            height: height === "fixed" ? 220 : "auto",
            boxShadow: showSpacing ? `inset 0 0 0 ${padding}px ${SPACING_PINK}` : undefined,
          }}
        >
          {ITEMS.slice(0, count).map((t, i) => (
            <span
              key={t}
              className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium"
              style={{
                background: i === 0 ? "#6F4E37" : "#F5EBDD",
                color: i === 0 ? "#fff" : "#1E1610",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <p className="rounded-xl bg-surface px-4 py-3 text-sm text-muted">
        В Figma это: <span className="font-medium text-fg">Auto layout</span> · {dir === "vertical" ? "Vertical" : dir === "wrap" ? "Wrap" : "Horizontal"} ·
        Gap {gap} · Padding {padding} · W {width === "hug" ? "Hug" : "Fixed"} × H {height === "hug" ? "Hug" : "Fixed"}.
        {width === "hug" && height === "hug"
          ? " Когда обе стороны Hug, выравнивание не видно: фрейму некуда двигать содержимое."
          : " Добавь элемент — остальные подвинутся сами. Без Auto Layout пришлось бы двигать всё руками."}
        {dir === "horizontal" && width === "fixed" &&
          " Если элементы не помещаются в фиксированную ширину, они вылезают за край — в Figma будет так же. Тогда включи Wrap или поставь ширину Hug."}
      </p>
    </div>
  );
}

/* ---------- Hug / Fill / Fixed ---------- */

type ChildSizing = "hug" | "fill" | "fixed";

export function HugFillFixed() {
  const [sizing, setSizing] = useState<ChildSizing>("hug");
  const [label, setLabel] = useState("В корзину");
  const [cardW, setCardW] = useState(320);

  const buttonStyle: React.CSSProperties =
    sizing === "fill"
      ? { flex: "1 1 0", minWidth: 0 }
      : sizing === "fixed"
        ? { width: 112, flex: "0 0 auto" }
        : { flex: "0 0 auto" };

  const note: Record<ChildSizing, string> = {
    hug: "Hug: кнопка ровно по тексту плюс padding. Напиши длинный текст — кнопка вырастет.",
    fill: "Fill container: кнопка забирает всё место, которое осталось после цены. Сузь карточку — кнопка сузится.",
    fixed: "Fixed 112 px: кнопка не меняется. Длинный текст обрежется — так делать стоит, только когда размер правда должен быть постоянным.",
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <ChoiceField
          label="Ширина кнопки"
          value={sizing}
          options={[
            ["hug", "Hug"],
            ["fill", "Fill"],
            ["fixed", "Fixed"],
          ]}
          onChange={setSizing}
        />
        <div className="flex flex-col gap-2">
          <label htmlFor="hff-label" className="text-sm font-medium">
            Текст кнопки
          </label>
          <input
            id="hff-label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            maxLength={32}
            className="h-9 rounded-lg border border-border bg-bg px-3 outline-none focus:border-accent"
          />
        </div>
      </div>
      <RangeField label="Ширина карточки" value={cardW} min={240} max={360} step={8} onChange={setCardW} />

      <div className="canvas-bg flex justify-center overflow-hidden rounded-xl p-4">
        <div
          className="flex max-w-full flex-col gap-3 rounded-2xl bg-white p-4 text-[#1E1610] transition-[width] duration-300"
          style={{ width: cardW }}
        >
          <div className="h-20 rounded-xl bg-[#E9DCCB]" />
          <p className="font-semibold">Капучино</p>
          <div className="flex items-center gap-3">
            <span className="shrink-0 font-semibold">230 ₽</span>
            <span
              className="truncate rounded-lg bg-[#6F4E37] px-4 py-2.5 text-center text-sm font-medium text-white outline-1 outline-offset-2 outline-dashed outline-[#2B59C3]"
              style={buttonStyle}
            >
              {label || " "}
            </span>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="text-sm text-muted">
        {note[sizing]}
      </p>
    </div>
  );
}
