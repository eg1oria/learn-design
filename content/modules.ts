export interface CourseModule {
  number: number;
  title: string;
  learn: string;
  /** шаг сквозного проекта «Зерно» */
  project: string;
  /** часть проекта, к которой относится модуль */
  phase: "elements" | "system" | "product";
}

export const modules: CourseModule[] = [
  {
    number: 0,
    title: "Знакомство с Figma",
    learn: "Аккаунт, файлы, интерфейс, Frame, навигация по холсту, слои",
    project: "Заводим файл проекта и раскладываем экраны-заглушки «Меню», «Напиток», «Корзина».",
    phase: "elements",
  },
  {
    number: 1,
    title: "Фигуры и слои",
    learn: "Прямоугольники, эллипсы, группы, выравнивание, распределение",
    project: "Рисуем логотип «Зерна» и четыре иконки навигации из простых фигур.",
    phase: "elements",
  },
  {
    number: 2,
    title: "Цвет",
    learn: "Fill, Stroke, HEX/RGB/HSL, контраст и доступность, как собрать палитру",
    project: "Собираем палитру кофейни и перекрашиваем экран «Меню».",
    phase: "elements",
  },
  {
    number: 3,
    title: "Типографика",
    learn: "Шрифты, размер, вес, line-height, иерархия текста, шрифтовая шкала",
    project: "Строим шрифтовую шкалу и набираем карточку напитка.",
    phase: "elements",
  },
  {
    number: 4,
    title: "Отступы и сетки",
    learn: "Система 8pt, Layout Grid, колонки, воздух и плотность",
    project: "Раскладываем экран «Меню» по сетке 8pt с колонками.",
    phase: "elements",
  },
  {
    number: 5,
    title: "Композиция",
    learn: "Визуальная иерархия, принципы гештальта, выравнивание, ритм",
    project: "Собираем экран «Напиток»: иерархия, группировка, ритм.",
    phase: "elements",
  },
  {
    number: 6,
    title: "Auto Layout",
    learn: "Направление, gap, padding, hug/fill/fixed, вложенность",
    project: "Переделываем кнопки, чипы и карточки на Auto Layout.",
    phase: "system",
  },
  {
    number: 7,
    title: "Компоненты",
    learn: "Main и Instance, Overrides, Variants, Component Properties",
    project: "Превращаем элементы в компоненты с вариантами: кнопка, чип, карточка, таб-бар.",
    phase: "system",
  },
  {
    number: 8,
    title: "Стили и переменные",
    learn: "Color/Text styles, Variables, дизайн-токены, светлая и тёмная тема",
    project: "Заводим цвета и шрифты в стили и переменные, делаем тёмную тему.",
    phase: "system",
  },
  {
    number: 9,
    title: "Иконки и изображения",
    learn: "Pen tool, векторы, Boolean operations, работа с фото, маски",
    project: "Рисуем иконки пером, работаем с фото напитков и масками.",
    phase: "product",
  },
  {
    number: 10,
    title: "Адаптивность",
    learn: "Constraints, мобильная и десктопная версии, брейкпоинты",
    project: "Делаем лендинг «Зерна» для десктопа и телефона.",
    phase: "product",
  },
  {
    number: 11,
    title: "Прототипирование",
    learn: "Связи между экранами, триггеры, Smart Animate, Overlays",
    project: "Связываем экраны в сценарий заказа: меню → напиток → корзина.",
    phase: "product",
  },
  {
    number: 12,
    title: "Передача в разработку",
    learn: "Dev Mode, экспорт, нейминг слоёв, как разработчик читает макет",
    project: "Готовим макеты к передаче: нейминг, экспорт, Dev Mode.",
    phase: "product",
  },
  {
    number: 13,
    title: "Финальный проект",
    learn: "Свой лендинг или экран приложения с нуля, с компонентами, стилями и адаптивом",
    project: "Собираем приложение и лендинг «Зерна» целиком из своей дизайн-системы.",
    phase: "product",
  },
];

export const PHASES: Record<CourseModule["phase"], { title: string; text: string }> = {
  elements: {
    title: "Элементы",
    text: "Модули 0–5: рисуем отдельные детали — логотип, иконки, палитру, шрифты, первые экраны.",
  },
  system: {
    title: "Дизайн-система",
    text: "Модули 6–8: превращаем детали в компоненты, стили и переменные, которые можно переиспользовать.",
  },
  product: {
    title: "Продукт",
    text: "Модули 9–13: собираем из системы готовое приложение и лендинг, связываем экраны, готовим к разработке.",
  },
};
