import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "О центре",
  description: `О центре ${site.name} — как мы работаем, откуда команда, во что верим. Без пафоса и маркетинга.`,
};

const timeline = [
  { year: "2013", event: "Центр основан как частный дом-ретрит на 6 человек." },
  { year: "2016", event: "Получена лицензия Минздрава РК на медицинскую деятельность." },
  { year: "2018", event: "Построен отдельный корпус семейной программы." },
  { year: "2021", event: "Запущена амбулаторная постреабилитационная программа." },
  { year: "2024", event: "Более 2000 человек прошли через программы центра." },
];

export default function AboutPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <h1>О центре</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          Частный реабилитационный центр в предгорьях Заилийского Алатау,
          основан в {site.foundedYear} году. Мы — не клиника. Мы — команда,
          которая делает одно и то же дело {site.yearsExperience} лет подряд и
          видела уже очень много разных историй.
        </p>

        <section className="mt-16">
          <h2>Во что мы верим</h2>
          <ul className="mt-6 flex flex-col gap-4 text-[var(--color-ink-soft)]">
            <li>
              Зависимость — это хроническое заболевание. Воля нужна, но одной её
              не хватает.
            </li>
            <li>
              Стыд и давление не лечат. Честный разговор и структура —
              лечат чаще.
            </li>
            <li>
              Родственники — не причина и не «виноватые», но часть системы.
              Поэтому семейная программа у нас — не дополнение, а отдельный
              модуль.
            </li>
            <li>
              Выписка — не конец. Первый год после выписки важнее самой
              программы.
            </li>
          </ul>
        </section>

        <section className="mt-16">
          <h2>Хроника</h2>
          <ol className="mt-8 flex flex-col gap-6">
            {timeline.map((t) => (
              <li key={t.year} className="grid grid-cols-[80px_1fr] gap-6">
                <span className="font-serif text-2xl text-[var(--color-accent)]">
                  {t.year}
                </span>
                <span className="border-l border-[var(--color-ink)]/10 pl-6 pt-1">
                  {t.event}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
