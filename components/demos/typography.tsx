"use client";

import { useId, useState } from "react";

/* ---------- До / после: иерархия текста ---------- */

export function HierarchyToggle() {
  const [after, setAfter] = useState(false);

  const s = after
    ? {
        tag: { fontSize: 12, fontWeight: 500, color: "#8A5A2B", letterSpacing: "0.02em" },
        name: { fontSize: 24, fontWeight: 650, color: "#1E1610", lineHeight: 1.2 },
        desc: { fontSize: 14, fontWeight: 400, color: "#6B5D52", lineHeight: 1.5 },
        price: { fontSize: 20, fontWeight: 650, color: "#1E1610" },
        meta: { fontSize: 12, fontWeight: 400, color: "#6B5D52" },
      }
    : {
        tag: { fontSize: 16, fontWeight: 400, color: "#1E1610" },
        name: { fontSize: 16, fontWeight: 400, color: "#1E1610", lineHeight: 1.3 },
        desc: { fontSize: 16, fontWeight: 400, color: "#1E1610", lineHeight: 1.3 },
        price: { fontSize: 16, fontWeight: 400, color: "#1E1610" },
        meta: { fontSize: 16, fontWeight: 400, color: "#1E1610" },
      };

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Версия карточки"
        value={after ? "after" : "before"}
        options={[
          ["before", "До"],
          ["after", "После"],
        ]}
        onChange={(v) => setAfter(v === "after")}
      />
      <div className="grid gap-4 md:grid-cols-[320px_1fr]">
        <div className="canvas-bg flex justify-center rounded-xl p-4">
          <div className="w-full max-w-[288px] rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-4 h-28 rounded-xl bg-[#E9DCCB]" aria-hidden="true" />
            <p style={s.tag}>Сезонное</p>
            <p className="mt-1" style={s.name}>
              Раф «Солёная карамель»
            </p>
            <p className="mt-2" style={s.desc}>
              Эспрессо, сливки и домашняя карамель с щепоткой морской соли.
            </p>
            <div className="mt-4 flex items-baseline justify-between">
              <span style={s.price}>290 ₽</span>
              <span style={s.meta}>0,3 л · 4 мин</span>
            </div>
          </div>
        </div>
        <div aria-live="polite" className="text-muted">
          {after ? (
            <ul className="flex flex-col gap-2">
              <li>
                <strong className="text-fg">Название</strong> крупнее (24 px) и плотнее — глаз
                попадает в него первым.
              </li>
              <li>
                <strong className="text-fg">Цена</strong> жирная, но меньше названия — второй
                уровень.
              </li>
              <li>
                <strong className="text-fg">Описание и мета</strong> мельче и серее — их читают,
                только если интересно.
              </li>
              <li>
                Метка «Сезонное» маленькая, но цветная — заметна, но не спорит с названием.
              </li>
              <li>Шрифт остался один. Изменились только размер, вес и цвет.</li>
            </ul>
          ) : (
            <p>
              Весь текст одного размера, веса и цвета. Попробуй за секунду ответить: как называется
              напиток и сколько он стоит? Глазу не за что зацепиться, приходится читать всё подряд.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Конструктор шрифтовой шкалы ---------- */

const RATIOS = [
  { value: 1.125, name: "1.125 · Major second" },
  { value: 1.2, name: "1.2 · Minor third" },
  { value: 1.25, name: "1.25 · Major third" },
  { value: 1.333, name: "1.333 · Perfect fourth" },
  { value: 1.5, name: "1.5 · Perfect fifth" },
];

const LEVELS = [
  { step: 4, name: "Display", sample: "Зерно", weight: 700 },
  { step: 3, name: "H1", sample: "Меню на сегодня", weight: 700 },
  { step: 2, name: "H2", sample: "Кофе с молоком", weight: 600 },
  { step: 1, name: "H3", sample: "Раф «Солёная карамель»", weight: 600 },
  { step: 0, name: "Body", sample: "Эспрессо, сливки и домашняя карамель.", weight: 400 },
  { step: -1, name: "Small", sample: "0,3 л · готовим 4 минуты", weight: 400 },
  { step: -2, name: "Caption", sample: "Цена указана для самовывоза", weight: 400 },
];

export function TypeScaleDemo() {
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(1.25);
  const [round, setRound] = useState(true);
  const baseId = useId();
  const ratioId = useId();

  const rows = LEVELS.map((lvl) => {
    const raw = base * ratio ** lvl.step;
    const size = round ? Math.round(raw) : Math.round(raw * 10) / 10;
    const lhRatio = lvl.step >= 1 ? 1.2 : 1.5;
    const lh = round ? Math.ceil((size * lhRatio) / 4) * 4 : Math.round(size * lhRatio * 10) / 10;
    return { ...lvl, raw, size, lh };
  });

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor={baseId} className="text-sm font-medium">
              Базовый размер (Body)
            </label>
            <span className="text-sm text-muted tabular-nums">{base} px</span>
          </div>
          <input
            id={baseId}
            type="range"
            min={14}
            max={20}
            value={base}
            onChange={(e) => setBase(Number(e.target.value))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={ratioId} className="text-sm font-medium">
            Коэффициент шкалы
          </label>
          <select
            id={ratioId}
            value={ratio}
            onChange={(e) => setRatio(Number(e.target.value))}
            className="h-9 rounded-lg border border-border bg-bg px-2"
          >
            {RATIOS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} />
        Округлять размеры до целых, line-height — до кратного 4
      </label>

      <div className="overflow-hidden rounded-xl border border-border">
        {rows.map((r) => (
          <div
            key={r.name}
            className="grid grid-cols-[72px_1fr] items-baseline gap-3 border-b border-border px-4 py-3 last:border-b-0 sm:grid-cols-[96px_120px_1fr]"
          >
            <span className="text-sm font-medium">{r.name}</span>
            <span className="text-xs text-subtle tabular-nums sm:text-sm">
              {r.size} / {r.lh} px
            </span>
            <span
              className="col-span-2 min-w-0 break-words text-fg sm:col-span-1"
              style={{ fontSize: r.size, lineHeight: `${r.lh}px`, fontWeight: r.weight }}
            >
              {r.sample}
            </span>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted">
        Каждый размер — предыдущий, умноженный на {ratio}. Маленький коэффициент даёт спокойную
        шкалу для плотных интерфейсов, большой — выразительную для лендингов. Для мобильного
        приложения обычно хватает 1.2–1.25. Нижние ступени часто не считают по формуле: текст мельче 12 px в интерфейсе не делают.
      </p>
    </div>
  );
}

/* ---------- Комфорт чтения: line-height и длина строки ---------- */

const TEXT =
  "Мы обжариваем зерно небольшими партиями каждую неделю, поэтому в меню всегда свежий кофе. Эспрессо готовим из смеси бразильской и эфиопской арабики: первая даёт шоколадную сладость, вторая — ягодную кислинку. Если любите мягкий вкус, попросите бариста приготовить напиток на альтернативном молоке, это бесплатно.";

export function ReadingComfort() {
  const [lh, setLh] = useState(1.1);
  const [measure, setMeasure] = useState(90);
  const lhId = useId();
  const mId = useId();

  const lhOk = lh >= 1.4 && lh <= 1.7;
  const mOk = measure >= 45 && measure <= 75;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor={lhId} className="text-sm font-medium">
              Line height
            </label>
            <span className={`text-sm tabular-nums ${lhOk ? "text-success" : "text-muted"}`}>
              {Math.round(lh * 100)}%
            </span>
          </div>
          <input
            id={lhId}
            type="range"
            min={0.9}
            max={2.2}
            step={0.05}
            value={lh}
            onChange={(e) => setLh(Number(e.target.value))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor={mId} className="text-sm font-medium">
              Длина строки
            </label>
            <span className={`text-sm tabular-nums ${mOk ? "text-success" : "text-muted"}`}>
              ~{measure} символов
            </span>
          </div>
          <input
            id={mId}
            type="range"
            min={25}
            max={110}
            step={5}
            value={measure}
            onChange={(e) => setMeasure(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-white p-5 text-[#1E1610]">
        <p style={{ fontSize: 16, lineHeight: lh, maxWidth: `${measure}ch` }}>{TEXT}</p>
      </div>

      <p aria-live="polite" className="text-sm text-muted">
        {lhOk && mOk
          ? "Так читать удобно: строки не слипаются и не разваливаются, глаз легко находит начало следующей строки."
          : [
              !lhOk &&
                (lh < 1.4
                  ? "Строки слишком близко — текст превращается в плотный серый блок."
                  : "Строки слишком далеко — абзац распадается на отдельные строчки."),
              !mOk &&
                (measure < 45
                  ? "Строка короткая — глаз прыгает с конца на начало слишком часто."
                  : "Строка длинная — трудно найти начало следующей строки."),
            ]
              .filter(Boolean)
              .join(" ")}{" "}
        Ориентир для абзаца: 140–160% и 45–75 символов.
      </p>
    </div>
  );
}

/* ---------- общий переключатель ---------- */

export function Segmented<T extends string>({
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
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="inline-flex max-w-full flex-wrap self-start rounded-lg border border-border bg-surface p-0.5 text-sm"
    >
      {options.map(([v, text]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={`rounded-md px-3 py-1.5 transition-colors sm:px-4 ${
            value === v ? "bg-bg font-medium text-fg shadow-sm" : "text-muted hover:text-fg"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
