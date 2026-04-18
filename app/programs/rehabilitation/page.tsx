import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Реабилитация",
  description:
    "Стационарная психотерапевтическая реабилитация. 30, 60 или 90 дней. КПТ, мотивационное интервью, 12 шагов, EMDR при травме, семейный блок.",
};

const schedule = [
  { time: "07:00", event: "Подъём, утренняя рефлексия в дневнике" },
  { time: "07:30", event: "Зарядка на воздухе / йога по желанию" },
  { time: "08:30", event: "Завтрак" },
  { time: "09:30", event: "Утренняя группа: цели на день, домашнее задание" },
  { time: "11:00", event: "Индивидуальная терапия (КПТ / MI) или групповая" },
  { time: "13:00", event: "Обед" },
  { time: "14:00", event: "Тихий час / прогулка" },
  { time: "15:30", event: "Лекция или психообразование" },
  { time: "17:00", event: "Трудотерапия, творческие мастерские, спорт" },
  { time: "19:00", event: "Ужин" },
  { time: "20:00", event: "Вечерняя группа / 12 шагов" },
  { time: "21:30", event: "Свободное время, звонки родным (по расписанию)" },
  { time: "23:00", event: "Отбой" },
];

const phases = [
  {
    title: "Фаза 1 — стабилизация (неделя 1–2)",
    body: "Адаптация, знакомство с терапевтом, первичная диагностика. Постепенное включение в групповой процесс.",
  },
  {
    title: "Фаза 2 — основная работа (неделя 3–8)",
    body: "Глубинная психотерапия: триггеры, созависимые паттерны, работа с травмой (по показаниям — EMDR). 12 шагов или светский аналог по выбору.",
  },
  {
    title: "Фаза 3 — подготовка к выписке (последние 2 недели)",
    body: "План трезвости на первый год: группы, терапевт, кризисные контакты. Сессии с семьёй. Repeтиция триггерных ситуаций.",
  },
];

export default function RehabilitationPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
          Программа
        </span>
        <h1 className="mt-2">Реабилитация</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          30, 60 или 90 дней в стационаре. Это основная программа, где
          происходит психотерапевтическая работа. Сроки не маркетинговые — они
          соответствуют клиническим рекомендациям: чем глубже стаж употребления,
          тем дольше нужна стационарная фаза.
        </p>

        <section className="mt-14">
          <h2>Три фазы программы</h2>
          <ol className="mt-8 flex flex-col gap-6">
            {phases.map((ph, i) => (
              <li
                key={ph.title}
                className="rounded-2xl border border-[var(--color-ink)]/10 bg-[var(--color-bg-alt)]/50 p-6"
              >
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  Этап {i + 1}
                </span>
                <h3 className="!mt-2">{ph.title}</h3>
                <p className="mt-3 text-[var(--color-ink-soft)]">{ph.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <h2>Как устроен день</h2>
            <span className="pb-1 text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
              без прикрас
            </span>
          </div>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Расписание жёсткое — это часть метода. Структура помогает тогда,
            когда самостоятельно держать её невозможно.
          </p>
          <ol className="mt-8 flex flex-col gap-0 divide-y divide-[var(--color-ink)]/10 border-y border-[var(--color-ink)]/10">
            {schedule.map((s) => (
              <li
                key={s.time}
                className="grid grid-cols-[70px_1fr] items-center gap-4 py-3"
              >
                <span className="flex items-center gap-2 font-mono text-sm text-[var(--color-accent)]">
                  <Clock size={14} aria-hidden /> {s.time}
                </span>
                <span className="text-sm">{s.event}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2>Что с собой привезти</h2>
          <ul className="mt-6 flex flex-col gap-3 text-[var(--color-ink-soft)]">
            <li>Удостоверение личности, полис (если есть)</li>
            <li>
              Одежду на 10 дней (прачечная есть), удобную обувь, тёплое — зимой
            </li>
            <li>Личные лекарства в оригинальной упаковке — сдаются на пост</li>
            <li>
              Без ноутбука и алкоголя в багаже; телефон — по расписанию,
              хранится на посту вне сессий
            </li>
          </ul>
        </section>

        <div className="mt-16 rounded-2xl bg-[var(--color-bg-alt)] p-8">
          <h3 className="!mt-0">Стоимость — по длительности</h3>
          <p className="mt-3 text-[var(--color-ink-soft)]">
            Фиксированная, пакетами 30 / 60 / 90 дней. Постреабилитация 12
            месяцев включена в пакеты 60+.
          </p>
          <Button href="/prices" variant="outline" className="mt-5">
            Посмотреть прайс
          </Button>
          <span className="mx-3 text-[var(--color-ink-soft)]">или</span>
          <Link href="/faq" className="underline">
            вопросы о программе
          </Link>
        </div>
      </div>
    </article>
  );
}
