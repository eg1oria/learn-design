"use client";

import { Spot } from "./spot";

/*
  Специально испорченные макеты. id каждого <Spot> совпадает с id ошибки
  в уроке (content/lessons/*.ts → spotErrors.errors).
*/

/* Урок 1: фигуры, выравнивание, промежутки */
export function BrokenDrinkCard() {
  return (
    <div className="w-[288px] rounded-[20px] bg-white p-3 text-[#1E1610] shadow-sm">
      <div className="relative">
        <div className="h-36 rounded-[14px] bg-[#E9DCCB]" />
        <Spot id="overflow" className="absolute top-3 -right-[10px]">
          <span className="block rounded-md bg-[#1E1610] px-2 py-0.5 text-xs font-semibold text-white">
            −20%
          </span>
        </Spot>
      </div>
      <Spot id="text-misaligned" className="mt-3 pl-[18px]">
        <p className="text-lg font-semibold">Капучино</p>
        <p className="text-sm text-[#6B5D52]">Эспрессо и молочная пена</p>
      </Spot>
      <div className="mt-3 flex items-center justify-between">
        <Spot id="uneven-chips" className="flex">
          {["S", "M", "L"].map((s, i) => (
            <span
              key={s}
              className={`flex h-8 w-10 items-center justify-center rounded-lg border text-sm ${
                i === 1 ? "border-[#1E1610] font-semibold" : "border-[#DDD5CC]"
              }`}
              style={{ marginLeft: i === 0 ? 0 : i === 1 ? 4 : 18 }}
            >
              {s}
            </span>
          ))}
        </Spot>
        <Spot id="icon-off-center" className="rounded-full">
          <span className="relative block size-10 rounded-full bg-[#6F4E37]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              className="absolute top-[15px] left-[16px]"
              aria-hidden="true"
            >
              <path d="M8 2v12M2 8h12" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
        </Spot>
      </div>
      <Spot id="radius-mismatch" className="mt-3">
        <span className="block rounded-[2px] bg-[#6F4E37] py-2.5 text-center text-sm font-medium text-white">
          В корзину · 230 ₽
        </span>
      </Spot>
    </div>
  );
}

/* Урок 2: цвет и контраст */
export function BrokenPromo() {
  return (
    <div className="w-[288px] rounded-[20px] bg-white p-4 text-[#1E1610] shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-lg font-semibold">Осеннее меню</p>
        <Spot id="red-on-brown" className="rounded-md">
          <span className="block rounded-md bg-[#6F4E37] px-2 py-0.5 text-xs font-semibold text-[#C0392B]">
            Хит
          </span>
        </Spot>
      </div>
      <Spot id="low-contrast" className="mt-1">
        <p className="text-sm text-[#BDBDBD]">Тыквенный латте и пряный чай до конца ноября</p>
      </Spot>
      <div className="mt-4 h-28 rounded-[14px] bg-[#F3E6D3]" />
      <div className="mt-4">
        <p className="mb-1 text-xs font-medium text-[#6B5D52]">Промокод</p>
        <Spot id="color-only" className="rounded-lg">
          <span className="block rounded-lg border-2 border-[#E5484D] px-3 py-2 text-sm">
            OSEN2O
          </span>
        </Spot>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <Spot id="white-on-yellow" className="flex-1 rounded-lg">
          <span className="block rounded-lg bg-[#F7C948] py-2.5 text-center text-sm font-semibold text-white">
            Заказать
          </span>
        </Spot>
        <Spot id="many-accents">
          <span className="text-sm font-semibold text-[#1F6FEB] underline">Подробнее</span>
        </Spot>
      </div>
    </div>
  );
}

/* Урок 3: типографика */
export function BrokenMenuCard() {
  return (
    <div className="w-[288px] rounded-[20px] bg-white p-4 text-[#1E1610] shadow-sm">
      <p className="text-xs font-semibold tracking-wide text-[#8A5A2B]">КОФЕ</p>
      <p style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.2 }} className="mt-1">
        Капучино
      </p>
      <Spot id="mixed-sizes">
        <p style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.3 }}>Классика с плотной пеной</p>
      </Spot>
      <Spot id="caps" className="mt-2">
        <p style={{ fontSize: 13, lineHeight: 1.5 }} className="text-[#4A4038]">
          ДВОЙНОЙ ЭСПРЕССО, ГОРЯЧЕЕ МОЛОКО И ГУСТАЯ МОЛОЧНАЯ ПЕНА СВЕРХУ
        </p>
      </Spot>
      <Spot id="tight-leading" className="mt-3">
        <p style={{ fontSize: 14, lineHeight: 1 }} className="text-[#4A4038]">
          Состав: эспрессо из смеси арабики, молоко 3,2% или альтернативное молоко на выбор
        </p>
      </Spot>
      <Spot id="centered" className="mt-3">
        <p style={{ fontSize: 14, lineHeight: 1.5 }} className="text-center text-[#4A4038]">
          Совет бариста: попробуйте с корицей или с сиропом солёной карамели, если любите послаще
        </p>
      </Spot>
      <Spot id="flat-price" className="mt-4">
        <div className="flex items-center justify-between" style={{ fontSize: 15 }}>
          <span className="text-[#6B5D52]">290 ₽</span>
          <span className="text-[#6B5D52]">0,3 л</span>
        </div>
      </Spot>
    </div>
  );
}

/* Урок 4: отступы и сетка */
export function BrokenSpacing() {
  return (
    <div className="w-[288px] rounded-[24px] bg-[#F5F1EC] pt-4 pb-5 text-[#1E1610] shadow-sm">
      <Spot id="edges" className="pr-2 pl-4">
        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold">Кофе</p>
          <span className="text-sm text-[#6B5D52]">Все</span>
        </div>
      </Spot>
      <div className="mt-3 flex flex-col px-4">
        <Spot id="uneven-list" className="flex flex-col">
          {["Капучино", "Латте", "Флэт уайт"].map((name, i) => (
            <div
              key={name}
              className="flex items-center gap-3 rounded-2xl bg-white p-3"
              style={{ marginTop: i === 0 ? 0 : i === 1 ? 6 : 20 }}
            >
              <span className="size-11 shrink-0 rounded-xl bg-[#E9DCCB]" />
              <span className="flex-1">
                <span className="block text-sm font-semibold">{name}</span>
                <span className="block text-xs text-[#6B5D52]">от 230 ₽</span>
              </span>
              {i === 2 ? (
                <Spot id="tap-target" className="rounded-full">
                  <span className="flex size-5 items-center justify-center rounded-full bg-[#6F4E37] text-xs leading-none text-white">
                    +
                  </span>
                </Spot>
              ) : (
                <span className="flex size-5 items-center justify-center rounded-full bg-[#6F4E37] text-xs leading-none text-white">
                  +
                </span>
              )}
            </div>
          ))}
        </Spot>
        <Spot id="section-title" className="mt-3">
          <p className="text-xl font-semibold">Десерты</p>
        </Spot>
        <Spot id="padding" className="mt-6 rounded-2xl">
          <div className="flex items-start gap-3 rounded-2xl bg-white px-3 pt-6 pb-1.5">
            <span className="size-11 shrink-0 rounded-xl bg-[#E9DCCB]" />
            <span className="flex-1">
              <span className="block text-sm font-semibold">Чизкейк</span>
              <span className="block text-xs text-[#6B5D52]">280 ₽</span>
            </span>
          </div>
        </Spot>
      </div>
    </div>
  );
}

/* Урок 5: композиция */
export function BrokenComposition() {
  return (
    <div className="w-[288px] rounded-[24px] bg-white p-4 text-[#1E1610] shadow-sm">
      <div className="h-32 rounded-2xl bg-[#E9DCCB]" />
      <Spot id="mixed-alignment" className="mt-4">
        <p className="text-center text-xl font-bold">Раф ванильный</p>
      </Spot>
      <p className="mt-1 text-sm text-[#6B5D52]">Эспрессо, сливки и ванильный сахар</p>
      <Spot id="no-groups" className="mt-2">
        <div className="flex flex-wrap gap-1.5">
          {["S", "M", "L", "Обычное", "Овсяное", "Миндальное"].map((t, i) => (
            <span
              key={t}
              className={`rounded-lg border px-2 py-1 text-xs ${
                i === 1 || i === 3 ? "border-[#1E1610] font-semibold" : "border-[#DDD5CC]"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </Spot>
      <Spot id="rhythm" className="mt-9">
        <p className="text-sm font-semibold">Добавки</p>
        <div className="mt-1 flex flex-col gap-1 text-sm text-[#4A4038]">
          <span>Корица · 0 ₽</span>
          <span>Сироп карамель · 40 ₽</span>
        </div>
      </Spot>
      <Spot id="far-price" className="mt-2 text-right">
        <span className="text-sm font-semibold">290 ₽</span>
      </Spot>
      <Spot id="two-primaries" className="mt-3">
        <div className="flex gap-2">
          <span className="flex-1 rounded-xl bg-[#6F4E37] py-2.5 text-center text-sm font-semibold text-white">
            В избранное
          </span>
          <span className="flex-1 rounded-xl bg-[#6F4E37] py-2.5 text-center text-sm font-semibold text-white">
            В корзину
          </span>
        </div>
      </Spot>
    </div>
  );
}
