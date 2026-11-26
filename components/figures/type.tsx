"use client";

import { useState } from "react";
import { Segmented } from "../demos/typography";

/* ---------- Три рычага иерархии ---------- */

export function TypeLevers() {
  const cols = [
    {
      name: "Размер",
      a: { fontSize: 22, fontWeight: 400, color: "#1E1610" },
      b: { fontSize: 14, fontWeight: 400, color: "#1E1610" },
    },
    {
      name: "Вес",
      a: { fontSize: 16, fontWeight: 700, color: "#1E1610" },
      b: { fontSize: 16, fontWeight: 400, color: "#1E1610" },
    },
    {
      name: "Цвет",
      a: { fontSize: 16, fontWeight: 400, color: "#1E1610" },
      b: { fontSize: 16, fontWeight: 400, color: "#7A6D62" },
    },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {cols.map((c) => (
        <div key={c.name} className="rounded-xl border border-border p-4">
          <p className="mb-3 text-sm font-medium text-muted">{c.name}</p>
          <div className="rounded-lg bg-white p-3">
            <p style={{ ...c.a, lineHeight: 1.25 }}>Флэт уайт</p>
            <p style={{ ...c.b, lineHeight: 1.4 }}>Двойной ристретто, молоко</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Список чатов: три уровня текста ---------- */

const CHATS = [
  { name: "Аня", text: "Взяла тебе раф, жду у входа", time: "9:41", unread: 2 },
  { name: "Бариста-клуб", text: "Олег: завтра каппинг в 18:00", time: "9:12", unread: 0 },
  { name: "Мама", text: "Позвони, как будешь свободен", time: "Вчера", unread: 0 },
];

export function ChatListType() {
  const [show, setShow] = useState(true);
  const mark = (n: number) =>
    show ? (
      <span
        aria-hidden="true"
        className="ml-1.5 inline-flex size-4 items-center justify-center rounded-full bg-[#2B59C3] align-middle text-[10px] leading-none font-semibold text-white"
      >
        {n}
      </span>
    ) : null;

  return (
    <div className="flex flex-col gap-4">
      <Segmented
        label="Показать уровни"
        value={show ? "on" : "off"}
        options={[
          ["on", "Уровни видны"],
          ["off", "Без подписей"],
        ]}
        onChange={(v) => setShow(v === "on")}
      />
      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <div className="canvas-bg flex justify-center rounded-xl p-4">
          <ul className="w-full max-w-[300px] divide-y divide-[#EEE] rounded-2xl bg-white px-3 shadow-sm">
            {CHATS.map((c, i) => (
              <li key={c.name} className="flex items-center gap-3 py-3">
                <span className="size-11 shrink-0 rounded-full bg-[#E9DCCB]" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[16px] font-semibold text-[#111]">
                      {c.name}
                      {i === 0 && mark(1)}
                    </span>
                    <span className="shrink-0 text-[12px] text-[#707070]">
                      {c.time}
                      {i === 0 && mark(3)}
                    </span>
                  </span>
                  <span className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="truncate text-[14px] text-[#666]">
                      {c.text}
                      {i === 0 && mark(2)}
                    </span>
                    {c.unread > 0 && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2B59C3] px-1.5 text-[11px] font-semibold text-white">
                        {c.unread}
                      </span>
                    )}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <ol className="flex flex-col gap-3 text-sm">
          <li>
            <span className="font-semibold">1 · Кто написал.</span>{" "}
            <span className="text-muted">Крупнее и жирнее всех, тёмный цвет.</span>
          </li>
          <li>
            <span className="font-semibold">2 · Что написал.</span>{" "}
            <span className="text-muted">Мельче, обычный вес, серый.</span>
          </li>
          <li>
            <span className="font-semibold">3 · Когда.</span>{" "}
            <span className="text-muted">Самый мелкий и светлый — справочная информация.</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
