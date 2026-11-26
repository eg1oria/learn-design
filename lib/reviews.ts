import fs from "node:fs";
import path from "node:path";
import type { ReviewAttempt, ReviewFile } from "@/content/types";

const DIR = path.join(process.cwd(), "content", "reviews");

/**
 * Результаты проверок лежат в content/reviews/<slug>.json.
 * Чтение синхронное: с Cache Components это «предсказуемые данные»,
 * они попадают в статическую оболочку страницы при сборке.
 */
export function getReview(slug: string): ReviewFile | null {
  const file = path.join(DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf8")) as ReviewFile;
    if (!Array.isArray(data.attempts) || data.attempts.length === 0) return null;
    return data;
  } catch {
    return null;
  }
}

export function latestAttempt(review: ReviewFile | null): ReviewAttempt | null {
  if (!review) return null;
  return review.attempts[review.attempts.length - 1] ?? null;
}

export interface ReviewSummary {
  status: ReviewAttempt["status"];
  score: number;
  bonus: boolean;
  attempts: number;
  date: string;
}

export function getReviewSummaries(slugs: string[]): Record<string, ReviewSummary> {
  const out: Record<string, ReviewSummary> = {};
  for (const slug of slugs) {
    const review = getReview(slug);
    const last = latestAttempt(review);
    if (!review || !last) continue;
    out[slug] = {
      status: last.status,
      score: last.score,
      bonus: Boolean(last.bonus),
      attempts: review.attempts.length,
      date: last.date,
    };
  }
  return out;
}
