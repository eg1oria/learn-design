"use client";

import { useEffect } from "react";
import { updateProgress } from "@/lib/progress";

/** Запоминает последний открытый урок для кнопки «Продолжить» */
export function TrackVisit({ slug }: { slug: string }) {
  useEffect(() => {
    updateProgress((p) => (p.lastLesson === slug ? p : { ...p, lastLesson: slug }));
  }, [slug]);
  return null;
}
