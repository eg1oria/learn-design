"use client";

import { useState } from "react";
import { ChoiceField, RangeField, SPACING_PINK } from "./controls";

/* ---------- Отступы карточки и восприятие ---------- */

const DRINKS = [
  { name: "Флэт уайт", desc: "Двойной ристретто и бархатное молоко", price: "260 ₽" },
  { name: "Раф ванильный", desc: "Эспрессо, сливки и ванильный сахар", price: "290 ₽" },
];

export function SpacingCard() {
  const [padding, setPadding] = useState(4);
  const [inner, setInner] = useState(4);
  const [outer, setOuter] = useState(4);
  const [snap, setSnap] = useState(true);
  const [showSpacing, setShowSpacing] = useState(true);
  const step = snap ? 4 : 1;

  const mood =
    padding < 12 ? "тесно: текст упирается в края" : padding <= 28 ? "комфортно" : "рыхло: карточка разваливается";
  const merges = outer <= inner;
  const on8 = (v: number) => v % 4 === 0;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <RangeField label="Padding карточки" value={padding} min={0} max={40} step={step} onChange={setPadding} />
        <RangeField label="Gap внутри карточки" value={inner} min={0} max={32} step={step} onChange={setInner} />
        <RangeField label="Между карточками" value={outer} min={0} max={40} step={step} onChange={setOuter} />
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={snap} onChange={(e) => setSnap(e.target.checked)} />
          Шаг 4 px (сетка 8pt)
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={showSpacing} onChange={(e) => setShowSpacing(e.target.checked)} />
          Подсветить отступы
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-[320px_1fr]">
        <div className="canvas-bg flex justify-center rounded-xl p-4">
          <div
            className="flex w-full max-w-[288px] flex-col rounded-[20px] bg-[#F5F1EC] p-3"
            style={{ gap: outer }}
          >
            {DRINKS.map((d) => (
              <div
                key={d.name}
                className="flex flex-col rounded-2xl bg-white text-[#1E1610]"
                style={{
                  padding,
                  gap: inner,
                  boxShadow: showSpacing ? `inset 0 0 0 ${padding}px ${SPACING_PINK}` : undefined,
                }}
              >
                <div className="h-16 rounded-xl bg-[#E9DCCB]" />
                <p className="text-base font-semibold leading-5">{d.name}</p>
                <p className="text-sm leading-5 text-[#6B5D52]">{d.desc}</p>
                <p className="text-sm font-semibold">{d.price}</p>
              </div>
            ))}
          </div>
        </div>
        <ul aria-live="polite" className="flex flex-col gap-3 text-sm">
          <li>
            <span className="font-semibold">Плотность:</span> <span className="text-muted">{mood}.</span>
          </li>
          <li>
            <span className="font-semibold">Группы:</span>{" "}
            <span className={merges ? "text-danger" : "text-muted"}>
              {merges
                ? "карточки сливаются — расстояние между ними не больше, чем внутри. Глаз не понимает, где кончается одна и начинается другая."
                : "читаются отдельно: снаружи отступ больше, чем внутри."}
            </span>
          </li>
          <li>
            <span className="font-semibold">Система:</span>{" "}
            <span className="text-muted">
              {[padding, inner, outer].every(on8)
                ? "все значения из шкалы 4/8 — их легко повторить на других экранах."
                : "есть значения вне шкалы. В одном месте 13, в другом 15 — и интерфейс начинает «плыть»."}
            </span>
          </li>
          <li className="text-subtle">Попробуй: padding 16, gap 8, между карточками 16.</li>
        </ul>
      </div>
    </div>
  );
}

/* ---------- Layout grid на экране телефона ---------- */

const FRAME_W = 393;

export function LayoutGridDemo() {
  const [cols, setCols] = useState(4);
  const [margin, setMargin] = useState(16);
  const [gutter, setGutter] = useState(16);
  const [show, setShow] = useState(true);

  const colW = (FRAME_W - margin * 2 - gutter * (cols - 1)) / cols;
  const half = Math.max(1, Math.floor(cols / 2));

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <ChoiceField
          label="Колонки (Count)"
          value={cols}
          options={[
            [2, "2"],
            [4, "4"],
            [6, "6"],
          ]}
          onChange={setCols}
        />
        <RangeField label="Margin" value={margin} min={0} max={32} step={4} onChange={setMargin} />
        <RangeField label="Gutter" value={gutter} min={0} max={32} step={4} onChange={setGutter} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
        Показать сетку (в Figma — <span className="font-medium">⌃G</span> / <span className="font-medium">Ctrl Shift 4</span>)
      </label>

      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <div className="canvas-bg flex justify-center overflow-hidden rounded-xl p-4">
          <div className="relative w-full max-w-[393px] overflow-hidden rounded-[28px] bg-white pt-4 pb-6 text-[#1E1610] shadow-sm">
            {show && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid"
                style={{
                  gridTemplateColumns: `repeat(${cols}, 1fr)`,
                  columnGap: gutter,
                  paddingInline: margin,
                }}
              >
                {Array.from({ length: cols }).map((_, i) => (
                  <div key={i} className="bg-[rgba(255,0,0,0.1)]" />
                ))}
              </div>
            )}
            <div
              className="relative grid gap-y-4"
              style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, columnGap: gutter, paddingInline: margin }}
            >
              <div style={{ gridColumn: `1 / -1` }} className="flex items-center justify-between">
                <p className="text-xl font-semibold">Меню</p>
                <span className="size-8 rounded-full bg-[#E9DCCB]" />
              </div>
              <div style={{ gridColumn: `1 / -1` }} className="h-24 rounded-2xl bg-[#6F4E37] p-3 text-sm font-medium text-white">
                Второй капучино за полцены
              </div>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{ gridColumn: `span ${half}` }} className="rounded-2xl bg-[#F5F1EC] p-2">
                  <div className="mb-2 aspect-square rounded-xl bg-[#E9DCCB]" />
                  <p className="truncate text-sm font-semibold">{["Капучино", "Латте", "Раф", "Какао"][i]}</p>
                  <p className="text-xs text-[#6B5D52]">от 230 ₽</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-sm text-muted">
          <p className="text-fg">
            Ширина колонки: <span className="font-semibold tabular-nums">{colW.toFixed(1)} px</span>
          </p>
          <p>
            Карточки напитков занимают по {half} {half === 1 ? "колонке" : "колонки"}, баннер — все {cols}. Края
            всех блоков стоят на линиях сетки.
          </p>
          <p>
            Для телефона обычно берут 4 колонки, margin 16–24 и gutter 8–16. Ширина колонки может быть дробной —
            важно, чтобы были ровными поля и промежутки.
          </p>
        </div>
      </div>
    </div>
  );
}
