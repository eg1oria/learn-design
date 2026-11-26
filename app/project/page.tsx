import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Container } from "@/components/ui";
import { getLessonByModule, lessons } from "@/content/lessons";
import { modules, PHASES } from "@/content/modules";
import { getReviewSummaries } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Проект «Зерно»",
  description: "Сквозной проект курса: приложение и лендинг кофейни «Зерно».",
};

const SCREENS = [
  { name: "Меню", text: "Категории, список напитков, поиск и нижняя навигация." },
  { name: "Напиток", text: "Фото, описание, выбор объёма и молока, добавки, кнопка «В корзину»." },
  { name: "Корзина", text: "Список заказа, время готовности, кофейня для самовывоза, оплата." },
  { name: "Профиль", text: "Бонусы, история заказов, любимые напитки, настройки." },
  { name: "Лендинг", text: "Сайт кофейни: предложение, меню, адреса, ссылка на приложение. Десктоп и телефон." },
];

export default function ProjectPage() {
  const reviews = getReviewSummaries(lessons.map((l) => l.slug));
  const phases = Object.entries(PHASES) as [keyof typeof PHASES, (typeof PHASES)[keyof typeof PHASES]][];

  return (
    <Container className="py-12 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-accent">Сквозной проект</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Кофейня «Зерно»</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          «Зерно» — небольшая сеть кофеен у метро и бизнес-центров. Утром у стойки очередь, и
          половина гостей уходит, не дождавшись. Кофейня хочет приложение: выбрал напиток по дороге,
          оплатил, забрал готовый без очереди.
        </p>
      </div>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Для кого</h2>
          <p className="mt-2 text-muted">
            Люди 20–40 лет, которые берут кофе по пути на работу или учёбу. У них одна рука занята,
            времени — пара минут, а заказывают они почти всегда одно и то же.
          </p>
        </div>
        <div className="rounded-2xl border border-border p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Что важно</h2>
          <ul className="mt-2 flex flex-col gap-1 text-muted">
            <li>Повторить любимый заказ в два касания.</li>
            <li>Крупные зоны нажатия — удобно одной рукой.</li>
            <li>Тёплый, спокойный характер бренда без пестроты.</li>
          </ul>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Экраны</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCREENS.map((s) => (
            <li key={s.name} className="rounded-xl bg-surface p-4">
              <p className="font-semibold">{s.name}</p>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Как проект растёт по модулям</h2>
        <div className="mt-6 flex flex-col gap-10">
          {phases.map(([key, phase], pi) => (
            <div key={key}>
              <p className="text-sm text-subtle">Этап {pi + 1}</p>
              <h3 className="text-lg font-semibold">{phase.title}</h3>
              <p className="mt-1 mb-4 max-w-2xl text-muted">{phase.text}</p>
              <ol className="flex flex-col divide-y divide-border rounded-2xl border border-border">
                {modules
                  .filter((m) => m.phase === key)
                  .map((m) => {
                    const lesson = getLessonByModule(m.number);
                    const review = lesson ? reviews[lesson.slug] : undefined;
                    return (
                      <li key={m.number} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:gap-4">
                        <span className="w-24 shrink-0 text-sm text-subtle tabular-nums">Модуль {m.number}</span>
                        <span className="flex-1">
                          {lesson ? (
                            <Link href={`/lessons/${lesson.slug}#task`} prefetch className="font-medium hover:text-accent">
                              {m.project}
                            </Link>
                          ) : (
                            <span className="text-muted">{m.project}</span>
                          )}
                        </span>
                        {review?.status === "passed" && <Badge tone="success">Принято · {review.score}/10</Badge>}
                        {review?.status === "needs-work" && <Badge tone="warning">Доработать</Badge>}
                        {!lesson && <Badge>Скоро</Badge>}
                      </li>
                    );
                  })}
              </ol>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
