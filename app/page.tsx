import Link from "next/link";
import { CourseMap, ProgressPanel } from "@/components/home/course-progress";
import { ArrowRightIcon } from "@/components/icons";
import { Container } from "@/components/ui";
import { lessonMeta, lessons } from "@/content/lessons";
import { modules, PHASES } from "@/content/modules";
import { getReviewSummaries } from "@/lib/reviews";

export default function Home() {
  const metas = lessons.map(lessonMeta);
  const reviews = getReviewSummaries(metas.map((l) => l.slug));

  return (
    <Container className="py-12 sm:py-20">
      <section className="max-w-3xl">
        <p className="text-sm font-medium text-accent">Интерактивный курс</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Дизайн в Figma с нуля</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          14 модулей: от первого фрейма до своего приложения. В каждом уроке — короткая теория, демо,
          которое можно потрогать, гайд по Figma и задание с проверкой. Все задания складываются в
          один проект — приложение кофейни «Зерно».
        </p>
      </section>

      <section aria-label="Прогресс" className="mt-10">
        <ProgressPanel lessons={metas} reviews={reviews} totalModules={modules.length} />
      </section>

      <section aria-labelledby="project-title" className="mt-16">
        <div className="flex flex-col gap-6 rounded-2xl bg-surface p-5 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-subtle">Сквозной проект</p>
            <h2 id="project-title" className="mt-1 text-2xl font-semibold tracking-tight">
              Приложение кофейни «Зерно»
            </h2>
            <p className="mt-2 text-muted">
              Заказ кофе с собой: меню, карточка напитка, корзина, профиль и лендинг. Сначала рисуешь
              детали, потом собираешь из них дизайн-систему, а в конце — готовый продукт.
            </p>
          </div>
          <Link
            href="/project"
            className="inline-flex items-center gap-2 self-start rounded-lg border border-border-strong bg-bg px-4 py-2 font-medium transition-colors hover:bg-surface-2 md:self-auto"
          >
            Бриф проекта <ArrowRightIcon size={16} />
          </Link>
        </div>
      </section>

      <section id="map" aria-labelledby="map-title" className="mt-16 scroll-mt-24">
        <h2 id="map-title" className="text-2xl font-semibold tracking-tight">
          Карта курса
        </h2>
        <p className="mt-2 mb-6 max-w-2xl text-muted">
          Модули идут по порядку, каждый опирается на предыдущий. Новые уроки открываются по мере
          прохождения.
        </p>
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {Object.entries(PHASES).map(([key, phase], i) => (
            <div key={key} className="rounded-xl border border-border p-4">
              <p className="text-sm text-subtle tabular-nums">Этап {i + 1}</p>
              <p className="font-semibold">{phase.title}</p>
              <p className="mt-1 text-sm text-muted">{phase.text}</p>
            </div>
          ))}
        </div>
        <CourseMap modules={modules} lessons={metas} reviews={reviews} />
      </section>
    </Container>
  );
}
