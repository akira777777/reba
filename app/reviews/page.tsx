import type { Metadata } from "next";
import { ShieldCheck, ExternalLink, Headphones } from "lucide-react";
import { reviews } from "@/components/sections/Reviews";
import { Badge } from "@/components/ui/Badge";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Отзывы и истории",
  description:
    "Отзывы пациентов и родственников — с пометкой о верификации, аудио-формат, ссылки на внешние площадки. Плюс — раздел критических отзывов и что мы с ними сделали.",
};

const audioReviews = [
  {
    who: "Э.К., 38 лет",
    role: "Выпускница программы 60 дней · через 8 месяцев",
    transcript:
      "Я долго не хотела слышать, что у меня проблема. Здесь меня не переубеждали — меня просто слушали. Когда я сама произнесла это вслух, стало легче. Дальше пошла работа.",
    audio: "/audio/review-ek.mp3",
  },
  {
    who: "Н.С., 52 года",
    role: "Отец подопечного · через 1 год 4 месяца",
    transcript:
      "Я думал, что веду сына «на лечение». А ушёл с тем, что первое, что нужно перестроить — это моё поведение. Семейная программа перевернула всю картину.",
    audio: "/audio/review-ns.mp3",
  },
];

const segments = [
  { label: "Сразу после выписки", count: 12 },
  { label: "Через 6 месяцев", count: 9 },
  { label: "Через 1 год", count: 14 },
  { label: "Через 2+ года", count: 7 },
];

export default function ReviewsPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-5xl">
        <h1>Отзывы и истории</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-ink-soft)]">
          Имена изменены, публикация — с письменного согласия. Реабилитация —
          индивидуальный процесс, результат не гарантирован. Отзывы с пометкой{" "}
          <Badge tone="verified">
            <ShieldCheck size={10} /> Верифицирован
          </Badge>{" "}
          прошли внутреннюю модерацию — мы подтвердили факт прохождения
          программы. Содержание отзыва при этом не правится.
        </p>

        <section className="mt-14">
          <h2>Сегменты</h2>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            Мы остаёмся на связи с выпускниками — сегмент показывает, через
            какое время после выписки записан отзыв.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm">
            {segments.map((s) => (
              <li
                key={s.label}
                className="rounded-full border border-[var(--color-ink)]/15 px-4 py-2"
              >
                {s.label}
                <span className="ml-2 text-[var(--color-ink-soft)]">
                  {s.count}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2>Текстовые отзывы</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {reviews.map((r, i) => (
              <blockquote
                key={i}
                className="flex flex-col rounded-2xl border border-[var(--color-ink)]/10 bg-[var(--color-bg-alt)]/40 p-6"
              >
                <p>«{r.quote}»</p>
                <footer className="mt-5 border-t border-[var(--color-ink)]/10 pt-4">
                  <p className="text-sm font-medium">{r.who}</p>
                  <p className="text-xs text-[var(--color-ink-soft)]">
                    {r.role}
                  </p>
                  {r.verified && (
                    <Badge tone="verified" className="mt-2">
                      <ShieldCheck size={10} /> Верифицирован
                    </Badge>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2>Аудио-отзывы</h2>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            Живой голос с согласия автора, без фото и видео — для сохранения
            анонимности. Под каждым — транскрипт.
          </p>
          <ul className="mt-8 flex flex-col gap-6">
            {audioReviews.map((a) => (
              <li
                key={a.who}
                className="rounded-2xl border border-[var(--color-ink)]/10 p-6"
              >
                <div className="flex items-center gap-3">
                  <Headphones
                    size={20}
                    className="text-[var(--color-accent)]"
                    aria-hidden
                  />
                  <div>
                    <p className="font-medium">{a.who}</p>
                    <p className="text-xs text-[var(--color-ink-soft)]">
                      {a.role}
                    </p>
                  </div>
                </div>
                <audio
                  controls
                  className="mt-4 w-full"
                  preload="none"
                  aria-label={`Аудио-отзыв ${a.who}`}
                >
                  <source src={a.audio} type="audio/mpeg" />
                </audio>
                <p className="mt-4 text-sm text-[var(--color-ink-soft)]">
                  «{a.transcript}»
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2>Внешние площадки</h2>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            Там модерацией занимаемся не мы — можно прочитать и оставить свой
            отзыв.
          </p>
          <ul className="mt-6 flex flex-wrap gap-4 text-sm">
            <li>
              <a
                href="https://2gis.kz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-ink)]/15 px-4 py-2 hover:bg-[var(--color-bg-alt)]"
              >
                2GIS <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-ink)]/15 px-4 py-2 hover:bg-[var(--color-bg-alt)]"
              >
                Google Maps <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a
                href="https://yandex.kz/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-ink)]/15 px-4 py-2 hover:bg-[var(--color-bg-alt)]"
              >
                Yandex Карты <ExternalLink size={12} />
              </a>
            </li>
          </ul>
        </section>

        <section id="criticism" className="mt-16 scroll-mt-24">
          <h2>Критика, которую мы разобрали</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            За 2024 год мы получили 17 критических отзывов — из них 11
            обоснованных. Публикуем суть без персональных данных и указываем,
            что изменили.
          </p>
          <ul className="mt-8 flex flex-col gap-4">
            <li className="rounded-2xl border border-[var(--color-ink)]/10 p-6">
              <p className="text-sm font-medium text-[var(--color-danger)]">
                «Утром мало времени на то, чтобы проснуться»
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                Отодвинули начало утренней группы на 30 минут, добавили 15 минут
                между завтраком и группой.
              </p>
            </li>
            <li className="rounded-2xl border border-[var(--color-ink)]/10 p-6">
              <p className="text-sm font-medium text-[var(--color-danger)]">
                «Нет информации о стоимости заранее»
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                Полный прайс теперь публичный и отправляется по email до приёма.
              </p>
            </li>
            <li className="rounded-2xl border border-[var(--color-ink)]/10 p-6">
              <p className="text-sm font-medium text-[var(--color-danger)]">
                «Семейная программа — слишком короткая»
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                Добавили амбулаторный формат на 3 месяца как основной вариант.
                Интенсив — только для тех, кто не из Алматы.
              </p>
            </li>
          </ul>
          <p className="mt-6 text-xs text-[var(--color-ink-soft)]">
            Полный разбор жалоб и принятых мер — по запросу через{" "}
            <a href="mailto:ombudsman@taulyzholy.kz" className="underline">
              ombudsman@taulyzholy.kz
            </a>
            .
          </p>
        </section>

        <section id="submit" className="mt-20 scroll-mt-24">
          <h2>Оставить свой отзыв</h2>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            Модерация 2–3 дня, смысл отзыва не правим. В форме — выбор режима
            публикации: под инициалами, анонимно или только для внутренней
            команды.
          </p>
          <div className="mt-6 rounded-2xl border border-[var(--color-ink)]/10 p-6 sm:p-8">
            <LeadForm variant="review" />
          </div>
        </section>
      </div>
    </article>
  );
}
