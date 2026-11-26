"use client";

import { useSyncExternalStore } from "react";

/**
 * Прогресс ученика хранится в localStorage.
 * Сервер всегда рендерит «пустой» прогресс, клиент подхватывает сохранённый
 * после гидрации — useSyncExternalStore делает это без ошибок гидрации.
 */
export interface Progress {
  /** отмеченные шаги гайда: slug → индексы шагов */
  steps: Record<string, number[]>;
  /** ответы квиза: slug → индекс вопроса → ответ */
  quiz: Record<string, Record<number, { choice: number; firstTryCorrect: boolean }>>;
  /** найденные ошибки в «Найди 5 ошибок» */
  spots: Record<string, string[]>;
  /** самопроверка задания перед сдачей */
  selfCheck: Record<string, string[]>;
  /** раскладка горячих клавиш */
  os?: "mac" | "win";
  /** последний открытый урок */
  lastLesson?: string;
}

const KEY = "figma-course:v1";

const EMPTY: Progress = { steps: {}, quiz: {}, spots: {}, selfCheck: {} };

let memoryRaw: string | null = null;
let cachedRaw: string | null | undefined;
let cachedValue: Progress = EMPTY;
const listeners = new Set<() => void>();

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return memoryRaw;
  }
}

function read(): Progress {
  const raw = readRaw();
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    cachedValue = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<Progress>) } : EMPTY;
  } catch {
    cachedValue = EMPTY;
  }
  return cachedValue;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerSnapshot = () => EMPTY;

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, getServerSnapshot);
}

export function updateProgress(fn: (p: Progress) => Progress) {
  const next = fn(read());
  const raw = JSON.stringify(next);
  memoryRaw = raw;
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    /* приватный режим: остаёмся в памяти */
  }
  listeners.forEach((l) => l());
}

export function toggleInList<T>(list: T[] | undefined, value: T): T[] {
  const arr = list ?? [];
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

/* --- раскладка клавиатуры --- */

const noopSubscribe = () => () => {};
const detectOs = (): "mac" | "win" =>
  /Mac|iPhone|iPad/.test(navigator.userAgent) ? "mac" : "win";

export function useOs(): "mac" | "win" {
  const progress = useProgress();
  const detected = useSyncExternalStore(noopSubscribe, detectOs, () => "mac" as const);
  return progress.os ?? detected;
}

export function setOs(os: "mac" | "win") {
  updateProgress((p) => ({ ...p, os }));
}

export function resetProgress() {
  updateProgress(() => EMPTY);
}
