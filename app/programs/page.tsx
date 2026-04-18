import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Программы",
  description:
    "Четыре программы: детоксикация, реабилитация, семейная, постреабилитация. Что делаем, чего не делаем, какие есть сроки и стоимость.",
};

const programs = [
  {
    slug: "detox",
    title: "Детоксикация",
    duration: "5–10 дней",
    lede: "Стационарно, под наблюдением врача-нарколога. Безопасный вывод из острого состояния.",
  },
  {
    slug: "rehabilitation",
    title: "Реабилитация",
    duration: "30 / 60 / 90 дней",
    lede: "Стационарная психотерапевтическая программа. Индивидуальные сессии, группы, терапевтическое сообщество.",
  },
  {
    slug: "family",
    title: "Семейная программа",
    duration: "3–5 дней интенсив + сопровождение",
    lede: "Для родственников — отдельный модуль. Не «курс для родни», а работа с созависимостью.",
  },
  {
    slug: "aftercare",
    title: "Постреабилитация",
    duration: "12 месяцев",
    lede: "Самая важная и самая незаметная часть. Группы поддержки, сопровождение, связь с терапевтом.",
  },
];

export default function ProgramsIndex() {
  return (
    <article className="section-y">
      <div className="container-x max-w-5xl">
        <h1>Программы</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-ink-soft)]">
          Мы не предлагаем «курс лечения». Мы работаем последовательно: сначала
          тело, потом — психика, потом — семья, потом — первый год после
          выписки. Каждый этап нужен, пропуск любого — риск срыва.
        </p>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {programs.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/programs/${p.slug}`}
                className="group block h-full"
              >
                <Card className="flex h-full flex-col gap-4 p-8 transition hover:border-[var(--color-accent)]/30">
                  <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
                    {p.duration}
                  </span>
                  <h3 className="!mt-0">{p.title}</h3>
                  <p className="text-[var(--color-ink-soft)]">{p.lede}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm text-[var(--color-accent)]">
                    Подробнее{" "}
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Card>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-20 rounded-2xl bg-[var(--color-bg-alt)] p-8 sm:p-10">
          <h2 className="!mt-0">Важное, что часто забывают спросить</h2>
          <ul className="mt-6 flex flex-col gap-4 text-[var(--color-ink-soft)]">
            <li>
              Программы подбираются после очного осмотра врача-нарколога. Мы не
              «продаём тариф по телефону».
            </li>
            <li>
              Минимальный рекомендованный цикл — 30 дней реабилитации + 12
              месяцев постреабилитации. Короче работает хуже.
            </li>
            <li>
              Семейная программа — отдельное направление. Можно пройти её, даже
              если зависимый сам не готов лечиться.
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
