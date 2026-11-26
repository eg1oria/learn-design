"use client";

import { useState } from "react";
import { Segmented } from "../demos/typography";

const PINK = "rgba(242, 78, 160, 0.22)";
const PINK_TEXT = "#C2185B";
const PURPLE = "#9747FF";
const BLUE = "#2B59C3";

/* ---------- Анатомия Auto Layout ---------- */

export function AutoLayoutAnatomy() {
  return (
    <div className="canvas-bg flex flex-col items-center gap-4 rounded-xl p-6">
      <div className="relative inline-flex items-center rounded-xl bg-[#6F4E37] text-white" style={{ padding: "12px 20px" }}>
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-5 rounded-l-xl" style={{ background: PINK }} />
        <span aria-hidden="true" className="absolute top-0 right-0 bottom-0 w-5 rounded-r-xl" style={{ background: PINK }} />
        <span aria-hidden="true" className="absolute top-0 right-5 left-5 h-3" style={{ background: PINK }} />
        <span aria-hidden="true" className="absolute right-5 bottom-0 left-5 h-3" style={{ background: PINK }} />
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M5 7h14l-1.5 11h-11z M9 7V5a3 3 0 0 1 6 0v2" strokeLinejoin="round" />
        </svg>
        <span aria-hidden="true" className="h-5 w-2" style={{ background: PINK }} />
        <span className="text-sm font-medium">В корзину</span>
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
        <div>
          <dt className="font-semibold" style={{ color: PINK_TEXT }}>Padding</dt>
          <dd className="text-muted">12 сверху/снизу, 20 по бокам</dd>
        </div>
        <div>
          <dt className="font-semibold" style={{ color: PINK_TEXT }}>Gap</dt>
          <dd className="text-muted">8 между иконкой и текстом</dd>
        </div>
        <div>
          <dt className="font-semibold">Direction</dt>
          <dd className="text-muted">Horizontal →</dd>
        </div>
        <div>
          <dt className="font-semibold">Size</dt>
          <dd className="text-muted">Hug × Hug</dd>
        </div>
      </dl>
    </div>
  );
}

/* ---------- Вложенные Auto Layout ---------- */

export function NestedLayouts() {
  const [show, setShow] = useState(true);
  const frame = (color: string, label: string) =>
    show
      ? {
          style: { outline: `1.5px dashed ${color}`, outlineOffset: 3 } as React.CSSProperties,
          tag: (
            <span className="absolute -top-[19px] left-0 rounded-sm px-1 text-[10px] leading-4 font-medium text-white" style={{ background: color }}>
              {label}
            </span>
          ),
        }
      : { style: {}, tag: null };

  const card = frame(BLUE, "Card ↓ gap 12");
  const info = frame("#1D7348", "Info ↓ gap 4");
  const row = frame("#C2552F", "Row → space between");

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Показать раскладку"
        value={show ? "on" : "off"}
        options={[
          ["on", "Раскладка видна"],
          ["off", "Как видит пользователь"],
        ]}
        onChange={(v) => setShow(v === "on")}
      />
      <div className="canvas-bg flex justify-center rounded-xl px-4 pt-8 pb-6">
        <div className="relative flex w-64 flex-col gap-3 rounded-2xl bg-white p-4 text-[#1E1610]" style={card.style}>
          {card.tag}
          <div className="h-24 rounded-xl bg-[#E9DCCB]" />
          <div className="relative mt-3 flex flex-col gap-1" style={info.style}>
            {info.tag}
            <p className="font-semibold">Капучино</p>
            <p className="text-sm text-[#6B5D52]">Эспрессо и молочная пена</p>
          </div>
          <div className="relative mt-3 flex items-center justify-between" style={row.style}>
            {row.tag}
            <span className="font-semibold">230 ₽</span>
            <span className="rounded-lg bg-[#6F4E37] px-3 py-2 text-sm font-medium text-white">В корзину</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-muted">
        Карточка — вертикальный Auto Layout. Внутри — ещё один вертикальный (название и описание) и
        горизонтальный (цена и кнопка). Любой интерфейс раскладывается на такие вложенные стопки.
      </p>
    </div>
  );
}

/* ---------- Разбор: кнопки App Store ---------- */

const STORE_LABELS = {
  ru: ["Загрузить", "Открыть", "Обновить"],
  en: ["Get", "Open", "Update"],
} as const;

export function HugButtons() {
  const [lang, setLang] = useState<"ru" | "en">("ru");
  const [fixed, setFixed] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        <Segmented
          label="Язык"
          value={lang}
          options={[
            ["ru", "Русский"],
            ["en", "English"],
          ]}
          onChange={setLang}
        />
        <Segmented
          label="Ширина кнопки"
          value={fixed ? "fixed" : "hug"}
          options={[
            ["hug", "Hug"],
            ["fixed", "Fixed 64"],
          ]}
          onChange={(v) => setFixed(v === "fixed")}
        />
      </div>
      <div className="canvas-bg flex justify-center rounded-xl p-4">
        <ul className="w-full max-w-[320px] divide-y divide-[#EEE] rounded-2xl bg-white px-4">
          {["Зерно", "Карты", "Музыка"].map((app, i) => (
            <li key={app} className="flex items-center gap-3 py-3">
              <span className="size-11 shrink-0 rounded-xl" style={{ background: ["#6F4E37", "#65C466", "#F2545B"][i] }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-[#111]">{app}</span>
                <span className="block text-xs text-[#707070]">Приложение</span>
              </span>
              <span
                className="shrink-0 overflow-hidden rounded-full bg-[#EEF1F6] py-1.5 text-center text-[13px] font-bold whitespace-nowrap text-[#2B59C3]"
                style={fixed ? { width: 64, paddingInline: 4 } : { paddingInline: 14 }}
              >
                {STORE_LABELS[lang][i]}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p aria-live="polite" className="text-sm text-muted">
        {fixed
          ? "С фиксированной шириной русские подписи обрезаются, а английские тонут в пустоте. Пришлось бы рисовать кнопку под каждый язык."
          : "Кнопка с Hug и одинаковым padding подстраивается под любое слово: короткое Get, длинное «Загрузить». Один компонент работает на всех языках."}
      </p>
    </div>
  );
}

/* ---------- Main и Instance в панели слоёв ---------- */

function Diamond({ filled }: { filled?: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M7 1.5 12.5 7 7 12.5 1.5 7z" fill={filled ? PURPLE : "none"} stroke={PURPLE} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function ComponentAnatomy() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_220px]">
      <div className="canvas-bg grid grid-cols-2 gap-4 rounded-xl p-4">
        <div className="flex flex-col items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: PURPLE }}>
            <Diamond filled /> Button
          </span>
          <span className="rounded-lg bg-[#6F4E37] px-4 py-2 text-sm font-medium text-white" style={{ outline: `1.5px solid ${PURPLE}`, outlineOffset: 3 }}>
            Button
          </span>
          <span className="text-xs text-muted">главный</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: PURPLE }}>
            <Diamond /> Button
          </span>
          <span className="rounded-lg bg-[#6F4E37] px-4 py-2 text-sm font-medium text-white" style={{ outline: `1.5px solid ${PURPLE}`, outlineOffset: 3 }}>
            Оплатить
          </span>
          <span className="text-xs text-muted">экземпляр с override</span>
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-subtle">Layers</p>
        <ul className="flex flex-col gap-1 text-sm">
          <li className="flex items-center gap-2" style={{ color: PURPLE }}>
            <Diamond filled /> Button
          </li>
          <li className="flex items-center gap-2 pl-4 text-muted">T Label</li>
          <li className="mt-2 flex items-center gap-2">□ Корзина</li>
          <li className="flex items-center gap-2 pl-4" style={{ color: PURPLE }}>
            <Diamond /> Button
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted">
          Компоненты в Figma всегда фиолетовые. Закрашенный ромб — главный, пустой — экземпляр.
        </p>
      </div>
    </div>
  );
}

/* ---------- Разбор: семейство кнопок Material 3 ---------- */

export function ButtonFamily() {
  const items = [
    { name: "Filled", style: { background: "#6F4E37", color: "#fff" } },
    { name: "Tonal", style: { background: "#EADDD0", color: "#3B2A1E" } },
    { name: "Outlined", style: { background: "transparent", color: "#6F4E37", border: "1px solid #8C7D71" } },
    { name: "Text", style: { background: "transparent", color: "#6F4E37" } },
    { name: "Elevated", style: { background: "#FBF7F3", color: "#6F4E37", boxShadow: "0 1px 3px rgba(0,0,0,0.25)" } },
  ];
  return (
    <div className="canvas-bg rounded-xl p-4">
      <div className="rounded-xl border border-dashed bg-white p-4" style={{ borderColor: PURPLE }}>
        <p className="mb-3 flex items-center gap-1 text-[11px] font-medium" style={{ color: PURPLE }}>
          <Diamond /> Button · Style = …
        </p>
        <div className="flex flex-wrap gap-3">
          {items.map((it) => (
            <div key={it.name} className="flex flex-col items-center gap-1.5">
              <span className="rounded-full px-5 py-2.5 text-sm font-medium" style={it.style}>
                Заказать
              </span>
              <span className="text-[11px] text-[#6B5D52]">{it.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
