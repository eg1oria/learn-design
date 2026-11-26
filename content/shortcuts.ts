export interface Shortcut {
  action: string;
  mac: string[];
  win: string[];
  /** модуль, где клавиша появляется впервые */
  module: number;
  note?: string;
}

/**
 * Горячие клавиши Figma, которые встречаются в курсе.
 * Ключ — id, на который ссылаются уроки через [[k:id]].
 */
export const shortcuts = {
  // Модуль 0 — интерфейс и навигация
  move: { action: "Инструмент Move: выделять и двигать", mac: ["V"], win: ["V"], module: 0 },
  frame: { action: "Инструмент Frame", mac: ["F"], win: ["F"], module: 0, note: "или A" },
  rect: { action: "Прямоугольник (Rectangle)", mac: ["R"], win: ["R"], module: 0 },
  text: { action: "Текст (Text)", mac: ["T"], win: ["T"], module: 0 },
  hand: {
    action: "Двигать холст",
    mac: ["Space"],
    win: ["Space"],
    module: 0,
    note: "зажать и тянуть мышью",
  },
  "zoom-in": { action: "Приблизить", mac: ["⌘", "+"], win: ["Ctrl", "+"], module: 0 },
  "zoom-out": { action: "Отдалить", mac: ["⌘", "−"], win: ["Ctrl", "−"], module: 0 },
  "zoom-scroll": {
    action: "Масштаб колесом мыши",
    mac: ["⌘", "Scroll"],
    win: ["Ctrl", "Scroll"],
    module: 0,
    note: "на тачпаде — щипок",
  },
  "zoom-fit": { action: "Показать всё на холсте", mac: ["⇧", "1"], win: ["Shift", "1"], module: 0 },
  "zoom-selection": {
    action: "Приблизить к выделенному",
    mac: ["⇧", "2"],
    win: ["Shift", "2"],
    module: 0,
  },
  "zoom-100": { action: "Масштаб 100%", mac: ["⇧", "0"], win: ["Shift", "0"], module: 0 },
  "next-frame": { action: "Следующий фрейм", mac: ["N"], win: ["N"], module: 0 },
  "prev-frame": { action: "Предыдущий фрейм", mac: ["⇧", "N"], win: ["Shift", "N"], module: 0 },
  undo: { action: "Отменить", mac: ["⌘", "Z"], win: ["Ctrl", "Z"], module: 0 },
  redo: { action: "Повторить", mac: ["⇧", "⌘", "Z"], win: ["Ctrl", "Shift", "Z"], module: 0 },
  rename: { action: "Переименовать слой", mac: ["⌘", "R"], win: ["Ctrl", "R"], module: 0 },
  forward: { action: "Слой на уровень выше", mac: ["⌘", "]"], win: ["Ctrl", "]"], module: 0 },
  backward: { action: "Слой на уровень ниже", mac: ["⌘", "["], win: ["Ctrl", "["], module: 0 },
  "select-child": {
    action: "Выделить вложенный слой",
    mac: ["Enter"],
    win: ["Enter"],
    module: 0,
  },
  "select-parent": {
    action: "Выделить родителя",
    mac: ["⇧", "Enter"],
    win: ["Shift", "Enter"],
    module: 0,
  },
  "quick-actions": {
    action: "Быстрый поиск команд (Actions)",
    mac: ["⌘", "/"],
    win: ["Ctrl", "/"],
    module: 0,
  },
  "shortcuts-panel": {
    action: "Список всех горячих клавиш",
    mac: ["⌃", "⇧", "?"],
    win: ["Ctrl", "Shift", "?"],
    module: 0,
  },
  "hide-ui": { action: "Скрыть панели", mac: ["⌘", "\\"], win: ["Ctrl", "\\"], module: 0 },

  // Модуль 1 — фигуры и слои
  ellipse: { action: "Эллипс (Ellipse)", mac: ["O"], win: ["O"], module: 1 },
  line: { action: "Линия (Line)", mac: ["L"], win: ["L"], module: 1 },
  arrow: { action: "Стрелка (Arrow)", mac: ["⇧", "L"], win: ["Shift", "L"], module: 1 },
  proportional: {
    action: "Ровная фигура / пропорции",
    mac: ["⇧"],
    win: ["Shift"],
    module: 1,
    note: "держать при рисовании или изменении размера",
  },
  "from-center": {
    action: "Рисовать от центра",
    mac: ["⌥"],
    win: ["Alt"],
    module: 1,
    note: "держать при рисовании",
  },
  duplicate: { action: "Дублировать", mac: ["⌘", "D"], win: ["Ctrl", "D"], module: 0 },
  "alt-drag": {
    action: "Копия перетаскиванием",
    mac: ["⌥", "Drag"],
    win: ["Alt", "Drag"],
    module: 1,
  },
  group: { action: "Сгруппировать", mac: ["⌘", "G"], win: ["Ctrl", "G"], module: 1 },
  ungroup: { action: "Разгруппировать", mac: ["⇧", "⌘", "G"], win: ["Ctrl", "Shift", "G"], module: 1 },
  "frame-selection": {
    action: "Обернуть выделенное во фрейм",
    mac: ["⌥", "⌘", "G"],
    win: ["Ctrl", "Alt", "G"],
    module: 1,
  },
  "align-left": { action: "Выровнять по левому краю", mac: ["⌥", "A"], win: ["Alt", "A"], module: 1 },
  "align-hcenter": {
    action: "Выровнять по центру (по горизонтали)",
    mac: ["⌥", "H"],
    win: ["Alt", "H"],
    module: 1,
  },
  "align-right": { action: "Выровнять по правому краю", mac: ["⌥", "D"], win: ["Alt", "D"], module: 1 },
  "align-top": { action: "Выровнять по верху", mac: ["⌥", "W"], win: ["Alt", "W"], module: 1 },
  "align-vcenter": {
    action: "Выровнять по середине (по вертикали)",
    mac: ["⌥", "V"],
    win: ["Alt", "V"],
    module: 1,
  },
  "align-bottom": { action: "Выровнять по низу", mac: ["⌥", "S"], win: ["Alt", "S"], module: 1 },
  "distribute-h": {
    action: "Распределить по горизонтали",
    mac: ["⌃", "⌥", "H"],
    win: ["Alt", "Shift", "H"],
    module: 1,
  },
  "distribute-v": {
    action: "Распределить по вертикали",
    mac: ["⌃", "⌥", "V"],
    win: ["Alt", "Shift", "V"],
    module: 1,
  },
  measure: {
    action: "Показать расстояния",
    mac: ["⌥"],
    win: ["Alt"],
    module: 1,
    note: "выделить объект, зажать и навести на другой",
  },
  nudge: {
    action: "Сдвинуть на 1 px / на 10 px",
    mac: ["←↑→↓"],
    win: ["←↑→↓"],
    module: 1,
    note: "с Shift — на 10 px",
  },
  "deep-select": {
    action: "Выделить слой внутри группы",
    mac: ["⌘", "Click"],
    win: ["Ctrl", "Click"],
    module: 1,
  },
  hide: { action: "Скрыть / показать слой", mac: ["⇧", "⌘", "H"], win: ["Ctrl", "Shift", "H"], module: 1 },
  lock: {
    action: "Заблокировать / разблокировать слой",
    mac: ["⇧", "⌘", "L"],
    win: ["Ctrl", "Shift", "L"],
    module: 1,
  },

  // Модуль 2 — цвет
  eyedropper: { action: "Пипетка: взять цвет", mac: ["I"], win: ["I"], module: 2 },
  opacity: {
    action: "Прозрачность слоя 10…100%",
    mac: ["1…0"],
    win: ["1…0"],
    module: 2,
    note: "1 — 10%, 5 — 50%, 0 — 100%",
  },
  "swap-fill-stroke": {
    action: "Поменять местами заливку и обводку",
    mac: ["⇧", "X"],
    win: ["Shift", "X"],
    module: 2,
  },
  "copy-props": {
    action: "Скопировать свойства",
    mac: ["⌥", "⌘", "C"],
    win: ["Ctrl", "Alt", "C"],
    module: 2,
  },
  "paste-props": {
    action: "Вставить свойства",
    mac: ["⌥", "⌘", "V"],
    win: ["Ctrl", "Alt", "V"],
    module: 2,
  },

  // Модуль 3 — типографика
  bold: { action: "Жирный", mac: ["⌘", "B"], win: ["Ctrl", "B"], module: 3 },
  italic: { action: "Курсив", mac: ["⌘", "I"], win: ["Ctrl", "I"], module: 3 },
  underline: { action: "Подчёркнутый", mac: ["⌘", "U"], win: ["Ctrl", "U"], module: 3 },
  "text-bigger": {
    action: "Увеличить кегль",
    mac: ["⇧", "⌘", ">"],
    win: ["Ctrl", "Shift", ">"],
    module: 3,
  },
  "text-smaller": {
    action: "Уменьшить кегль",
    mac: ["⇧", "⌘", "<"],
    win: ["Ctrl", "Shift", "<"],
    module: 3,
  },
  "text-align-left": {
    action: "Текст по левому краю",
    mac: ["⌥", "⌘", "L"],
    win: ["Ctrl", "Alt", "L"],
    module: 3,
  },
  "text-align-center": {
    action: "Текст по центру",
    mac: ["⌥", "⌘", "T"],
    win: ["Ctrl", "Alt", "T"],
    module: 3,
  },
  "text-align-right": {
    action: "Текст по правому краю",
    mac: ["⌥", "⌘", "R"],
    win: ["Ctrl", "Alt", "R"],
    module: 3,
  },

  // Модуль 4 — отступы и сетки
  "layout-grid": {
    action: "Показать / скрыть Layout grid",
    mac: ["⌃", "G"],
    win: ["Ctrl", "Shift", "4"],
    module: 4,
  },
  rulers: { action: "Линейки", mac: ["⇧", "R"], win: ["Shift", "R"], module: 4, note: "из линеек вытягиваются направляющие" },
  "nudge-big": {
    action: "Сдвиг на 8 px вместо 10",
    mac: ["⇧", "←↑→↓"],
    win: ["Shift", "←↑→↓"],
    module: 4,
    note: "шаг меняется в Preferences → Nudge amount",
  },

  // Модуль 6 — Auto Layout
  "auto-layout": { action: "Добавить Auto Layout", mac: ["⇧", "A"], win: ["Shift", "A"], module: 6 },
  "remove-auto-layout": {
    action: "Убрать Auto Layout",
    mac: ["⌥", "⇧", "A"],
    win: ["Alt", "Shift", "A"],
    module: 6,
  },

  // Модуль 7 — компоненты
  "create-component": {
    action: "Создать компонент",
    mac: ["⌥", "⌘", "K"],
    win: ["Ctrl", "Alt", "K"],
    module: 7,
  },
  "detach-instance": {
    action: "Отвязать экземпляр (Detach)",
    mac: ["⌥", "⌘", "B"],
    win: ["Ctrl", "Alt", "B"],
    module: 7,
  },
  "layers-tab": { action: "Вкладка Layers", mac: ["⌥", "1"], win: ["Alt", "1"], module: 7 },
  "assets-tab": { action: "Вкладка Assets: компоненты", mac: ["⌥", "2"], win: ["Alt", "2"], module: 7 },

  // Сдача работ
  "copy-link": {
    action: "Ссылка на выделенный фрейм",
    mac: ["ПКМ"],
    win: ["ПКМ"],
    module: 0,
    note: "Copy/Paste as → Copy link to selection",
  },
} satisfies Record<string, Shortcut>;

export type ShortcutId = keyof typeof shortcuts;

export function getShortcut(id: ShortcutId): Shortcut {
  return shortcuts[id];
}
