import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CopyText } from "@/components/copy-button";
import { Demo } from "@/components/demos";
import { Figure } from "@/components/figures";
import { ArrowLeftIcon, ArrowRightIcon, ClockIcon, StarIcon } from "@/components/icons";
import { Keys } from "@/components/keys";
import { Blocks } from "@/components/lesson/blocks";
import { Feedback } from "@/components/lesson/feedback";
import { FigmaSteps } from "@/components/lesson/figma-steps";
import { Quiz } from "@/components/lesson/quiz";
import { SelfCheck } from "@/components/lesson/self-check";
import { TrackVisit } from "@/components/lesson/track-visit";
import { Rich } from "@/components/rich";
import { SpotErrors } from "@/components/spot/spot-errors";
import { Container, DifficultyMeter, LessonSection } from "@/components/ui";
import { glossary } from "@/content/glossary";
import { getLesson, getLessonByModule, lessons } from "@/content/lessons";
import { modules } from "@/content/modules";
import { getShortcut } from "@/content/shortcuts";
import { getReview, latestAttempt } from "@/lib/reviews";
import { XP } from "@/lib/xp";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lessons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {};
  return { title: `Урок ${lesson.module}. ${lesson.title}`, description: lesson.summary };
}

const TOC = [
  { id: "why", title: "Зачем это нужно" },
  { id: "theory", title: "Теория" },
  { id: "demo", title: "Попробуй руками" },
  { id: "figma", title: "Гайд в Figma" },
  { id: "quiz", title: "Мини-квиз" },
  { id: "task", title: "Задание" },
  { id: "submit", title: "Как сдать" },
  { id: "feedback", title: "Фидбек" },
  { id: "cheatsheet", title: "Шпаргалка" },
];

export default function LessonPage({ params }: PageProps<"/lessons/[slug]">) {
  return (
    <Container className="py-10 sm:py-16">
      <div className="lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="Разделы урока" className="sticky top-24">
            <p className="mb-3 text-sm font-medium text-subtle">В уроке</p>
            <ol className="flex flex-col gap-1 text-sm">
              {TOC.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="flex gap-2 rounded-md py-1 text-muted transition-colors hover:text-fg"
                  >
                    <span className="w-5 text-subtle tabular-nums">{i + 1}</span>
                    {t.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <Suspense fallback={<LessonSkeleton />}>
          <LessonContent params={params} />
        </Suspense>
      </div>
    </Container>
  );
}

function LessonSkeleton() {
  return (
    <div className="min-w-0 max-w-3xl animate-pulse" aria-busy="true" aria-label="Загрузка урока">
      <div className="mb-6 h-4 w-28 rounded bg-surface-2" />
      <div className="mb-3 h-4 w-16 rounded bg-surface-2" />
      <div className="h-10 w-2/3 rounded-lg bg-surface-2" />
      <div className="mt-5 h-5 w-full rounded bg-surface-2" />
      <div className="mt-2 h-5 w-4/5 rounded bg-surface-2" />
      <div className="mt-12 h-40 rounded-2xl bg-surface" />
    </div>
  );
}

async function LessonContent({ params }: { params: PageProps<"/lessons/[slug]">["params"] }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const review = getReview(slug);
  const last = latestAttempt(review);
  const maxXp = XP.lesson + lesson.quiz.length * XP.quizAnswer + 10 * XP.perScorePoint + XP.bonus;
  const prev = lesson.module > 0 ? modules[lesson.module - 1] : null;
  const next = modules[lesson.module + 1] ?? null;
  const prevLesson = prev ? getLessonByModule(prev.number) : undefined;
  const nextLesson = next ? getLessonByModule(next.number) : undefined;
  const submitMessage = `Сдаю урок ${lesson.module}: <ссылка на фрейм>`;

  return (
    <>
      <TrackVisit slug={slug} />
      <article className="min-w-0 max-w-3xl">
        <header className="mb-12">
          <Link
            href="/#map"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeftIcon size={14} /> Карта курса
          </Link>
          <p className="mb-2 text-sm font-medium text-accent">Урок {lesson.module}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{lesson.title}</h1>
          <p className="mt-4 text-lg text-muted">{lesson.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon size={16} /> ~{lesson.minutes} минут
            </span>
            <DifficultyMeter value={lesson.assignment.difficulty} />
            <span>До {maxXp} XP</span>
          </div>
        </header>

        <div className="flex flex-col gap-16">
          <LessonSection id="why" index={1} title="Зачем это нужно">
            <p className="text-lg leading-8">
              <Rich text={lesson.why.text} />
            </p>
            <div className="mt-6 rounded-2xl bg-surface p-5">
              <p className="text-sm font-medium text-subtle">Пример из жизни · {lesson.why.example.product}</p>
              <p className="mt-2 leading-7 text-muted">{lesson.why.example.text}</p>
            </div>
          </LessonSection>

          <LessonSection id="theory" index={2} title="Теория">
            <Blocks blocks={lesson.theory} />
            <div className="mt-10 rounded-2xl border border-border p-4 sm:p-6">
              <p className="text-sm font-medium text-subtle">Разбор · {lesson.caseStudy.product}</p>
              <h3 className="mt-1 text-lg font-semibold">{lesson.caseStudy.title}</h3>
              <p className="mt-2 mb-5 leading-7 text-muted">
                <Rich text={lesson.caseStudy.text} />
              </p>
              {lesson.caseStudy.figure && <Figure id={lesson.caseStudy.figure} />}
            </div>
          </LessonSection>

          <LessonSection id="demo" index={3} title="Попробуй руками">
            <div className="flex flex-col gap-10">
              {lesson.demos.map((d) => (
                <div key={d.id}>
                  <h3 className="text-lg font-semibold">{d.title}</h3>
                  <p className="mt-1 mb-4 text-muted">{d.intro}</p>
                  <div className="rounded-2xl border border-border p-4 sm:p-6">
                    <Demo id={d.id} />
                  </div>
                </div>
              ))}
              {lesson.spotErrors && (
                <div>
                  <h3 className="text-lg font-semibold">Найди {lesson.spotErrors.errors.length} ошибок</h3>
                  <p className="mt-1 mb-4 text-muted">{lesson.spotErrors.intro}</p>
                  <div className="rounded-2xl border border-border p-4 sm:p-6">
                    <SpotErrors slug={slug} mock={lesson.spotErrors.mock} errors={lesson.spotErrors.errors} />
                  </div>
                </div>
              )}
            </div>
          </LessonSection>

          <LessonSection id="figma" index={4} title="Пошаговый гайд в Figma">
            <p className="mb-6 text-muted">
              Открой Figma рядом с этой страницей и проходи шаги по порядку. Отмечай сделанное — за
              все шаги +{XP.lesson} XP.
            </p>
            <FigmaSteps
              slug={slug}
              steps={lesson.figmaSteps.map((s) => ({ title: s.title, content: <Rich text={s.text} /> }))}
            />
          </LessonSection>

          <LessonSection id="quiz" index={5} title="Мини-квиз">
            <Quiz slug={slug} questions={lesson.quiz} />
          </LessonSection>

          <LessonSection id="task" index={6} title="Задание">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-xl font-semibold">{lesson.assignment.title}</h3>
                <DifficultyMeter value={lesson.assignment.difficulty} />
              </div>
              <p className="rounded-xl bg-accent-soft px-4 py-3 text-fg">
                <span className="font-semibold">Проект «Зерно». </span>
                {lesson.assignment.projectStep}
              </p>
              <Blocks blocks={lesson.assignment.brief} />
              <div>
                <h4 className="mb-1 font-semibold">Критерии проверки</h4>
                <p className="mb-3 text-sm text-muted">
                  По этим пунктам проверяется работа. Отметь их сам перед сдачей.
                </p>
                <div className="rounded-2xl border border-border p-2">
                  <SelfCheck slug={slug} items={lesson.assignment.checklist} reviewed={last?.checklist} />
                </div>
              </div>
              <div className="rounded-2xl border border-border p-5">
                <p className="flex items-center gap-2 font-semibold">
                  <StarIcon size={18} className="text-warning" />
                  Бонус: {lesson.assignment.bonus.title}
                  <span className="text-sm font-normal text-subtle">+{XP.bonus} XP</span>
                </p>
                <p className="mt-2 leading-7 text-muted">
                  <Rich text={lesson.assignment.bonus.text} />
                </p>
              </div>
            </div>
          </LessonSection>

          <LessonSection id="submit" index={7} title="Как сдать">
            <ol className="flex flex-col gap-5 leading-7 text-muted">
              <li>
                <p className="font-semibold text-fg">1. Скопируй ссылку на работу</p>
                <p>
                  Один фрейм: правый клик по нему → <Ui>Copy/Paste as</Ui>{" "}
                  → <Ui>Copy link to selection</Ui>. Всё
                  задание целиком: правый клик по странице урока в разделе Pages →{" "}
                  <Ui>Copy link to page</Ui>.
                  Делиться файлом публично не нужно: агент открывает его через твой подключённый аккаунт Figma.
                </p>
              </li>
              <li>
                <p className="font-semibold text-fg">2. Отправь сообщение агенту в чат</p>
                <div className="mt-2">
                  <CopyText text={submitMessage} />
                </div>
              </li>
              <li>
                <p className="font-semibold text-fg">Если ссылка не открывается — пришли картинку</p>
                <p>
                  Выдели фрейм → в правой панели внизу раздел <Ui>Export</Ui>{" "}
                  → <Ui>+</Ui> → PNG, 2x → Export. Перетащи файл в
                  чат с тем же сообщением. По картинке не видно структуру слоёв, поэтому часть критериев
                  проверить не получится.
                </p>
              </li>
              <li>
                <p className="font-semibold text-fg">Что будет дальше</p>
                <p>
                  Агент проверит работу по критериям, даст оценку и разбор и сохранит их в{" "}
                  <Ui>content/reviews/{slug}.json</Ui> — отзыв появится ниже.
                  Если нужно доработать, исправь и отправь «Сдаю урок {lesson.module} повторно: …» —
                  агент сравнит с прошлой попыткой.
                </p>
              </li>
            </ol>
          </LessonSection>

          <LessonSection id="feedback" index={8} title="Фидбек">
            <Feedback lesson={lesson} review={review} />
          </LessonSection>

          <LessonSection id="cheatsheet" index={9} title="Шпаргалка урока">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-3 font-semibold">Горячие клавиши</h3>
                <ul className="divide-y divide-border rounded-2xl border border-border">
                  {lesson.cheatsheet.keys.map((id) => {
                    const s = getShortcut(id);
                    return (
                      <li key={id} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
                        <span className="text-muted">{s.action}</span>
                        <Keys id={id} />
                      </li>
                    );
                  })}
                </ul>
                <Link href="/cheatsheet" className="mt-3 inline-block text-sm text-accent hover:underline">
                  Все клавиши курса
                </Link>
              </div>
              <div>
                <h3 className="mb-3 font-semibold">Термины</h3>
                <dl className="flex flex-col gap-3">
                  {lesson.cheatsheet.terms.map((id) => {
                    const t = glossary[id];
                    return (
                      <div key={id}>
                        <dt className="text-sm font-semibold">
                          {t.en} <span className="font-normal text-subtle">· {t.ru}</span>
                        </dt>
                        <dd className="text-sm text-muted">{t.def}</dd>
                      </div>
                    );
                  })}
                </dl>
                <Link href="/glossary" className="mt-3 inline-block text-sm text-accent hover:underline">
                  Весь глоссарий
                </Link>
              </div>
            </div>
          </LessonSection>
        </div>

        <nav aria-label="Соседние уроки" className="mt-16 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
          {prev ? (
            prevLesson ? (
              <Link
                href={`/lessons/${prevLesson.slug}`}
                  prefetch
                className="group rounded-2xl border border-border p-4 transition-colors hover:border-border-strong"
              >
                <span className="flex items-center gap-1.5 text-sm text-subtle">
                  <ArrowLeftIcon size={14} /> Урок {prev.number}
                </span>
                <span className="mt-1 block font-semibold">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )
          ) : (
            <span className="hidden sm:block" />
          )}
          {next &&
            (nextLesson ? (
              <Link
                href={`/lessons/${nextLesson.slug}`}
                  prefetch
                className="rounded-2xl border border-border p-4 text-right transition-colors hover:border-border-strong"
              >
                <span className="flex items-center justify-end gap-1.5 text-sm text-subtle">
                  Урок {next.number} <ArrowRightIcon size={14} />
                </span>
                <span className="mt-1 block font-semibold">{next.title}</span>
              </Link>
            ) : (
              <div className="rounded-2xl border border-dashed border-border-strong p-4 text-right">
                <span className="text-sm text-subtle">Урок {next.number} · скоро</span>
                <span className="mt-1 block font-semibold text-muted">{next.title}</span>
              </div>
            ))}
        </nav>
      </article>
    </>
  );
}

function Ui({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-surface-2 px-1.5 py-0.5 font-sans text-[0.9em] font-medium text-fg">{children}</code>
  );
}
