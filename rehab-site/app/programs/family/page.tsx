import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Семейная программа",
  description:
    "Работа с созависимостью для родственников зависимого. Отдельный модуль, можно пройти даже если зависимый не готов лечиться.",
};

const formats = [
  {
    title: "Интенсив 3–5 дней",
    body: "Для родственников, приехавших издалека. Проживание на территории, индивидуальные сессии + группа созависимых, психообразование.",
  },
  {
    title: "Амбулаторный формат",
    body: "Для жителей Алматы. Раз в неделю — индивидуальная сессия + раз в неделю — группа поддержки. 3 месяца минимум.",
  },
  {
    title: "Онлайн-сопровождение",
    body: "Для тех, кто не в Казахстане или не может приезжать. Видеосессии с семейным консультантом, закрытый онлайн-чат группы.",
  },
];

export default function FamilyPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
          Программа
        </span>
        <h1 className="mt-2">Семейная программа</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          Созависимость — не метафора и не «вина». Это набор выученных реакций,
          которые помогали вам жить рядом с зависимым человеком и которые теперь
          мешают всем — и ему, и вам. Семейная программа у нас — не приложение к
          основному курсу, а самостоятельный модуль. Её можно пройти, даже если
          ваш близкий отказывается лечиться.
        </p>

        <section className="mt-14">
          <h2>Что вы получите</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {[
              "Понимание механики зависимости — почему воля «не работает»",
              "Навык разговора без упрёков, шантажа и «спасательства»",
              "План действий на случай срыва — что делать и чего не делать",
              "Контакт с людьми в похожей ситуации — вы не один",
              "Работу с собственным истощением — тревогой, виной, стыдом",
            ].map((i) => (
              <li key={i} className="flex gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden
                />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2>Три формата</h2>
          <ul className="mt-6 flex flex-col gap-6">
            {formats.map((f) => (
              <li
                key={f.title}
                className="rounded-2xl border border-[var(--color-ink)]/10 p-6"
              >
                <h3 className="!mt-0">{f.title}</h3>
                <p className="mt-3 text-[var(--color-ink-soft)]">{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2>Если близкий отказывается лечиться</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Принудительно мы никого не принимаем — это противоречит нашему
            этическому кодексу. Но со{" "}
            <strong>мотивационным интервью</strong> (Miller &amp; Rollnick) мы
            умеем работать: обучим вас строить разговор без давления и
            манипуляций, чтобы решение о лечении человек принял сам. Часто это
            занимает 2–6 месяцев и требует терпения.
          </p>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            «Интервенцию» в стиле американского ТВ — с засадой, ультиматумом и
            камерами — мы не делаем. У неё низкая эффективность и высокий риск
            разрушить контакт.
          </p>
        </section>

        <div className="mt-14 rounded-2xl bg-[var(--color-bg-alt)] p-8">
          <h3 className="!mt-0">Запись на первую консультацию</h3>
          <p className="mt-3 text-[var(--color-ink-soft)]">
            60 минут, очно или видео. Семейный консультант выслушает ситуацию и
            предложит один из форматов — или скажет, что пока формат не нужен.
          </p>
          <Button href="/contacts" className="mt-5">
            Записаться
          </Button>
          <span className="mx-3 text-[var(--color-ink-soft)]">или</span>
          <Link href="/articles" className="underline">
            почитать статьи для родственников
          </Link>
        </div>
      </div>
    </article>
  );
}
