import Image from "next/image";
import Link from "next/link";

export const team = [
  {
    id: "photo-1559839734-2b71ea197ec2",
    name: "Ербол С.",
    role: "Главный врач-нарколог",
    since: "в наркологии с 2009 г.",
    bio: "КМН, супервизор. Член Казахстанской ассоциации наркологов.",
  },
  {
    id: "photo-1573496359142-b8d87734a5a2",
    name: "Айгуль К.",
    role: "Клинический психолог",
    since: "в практике с 2011 г.",
    bio: "КПТ, мотивационное интервьюирование, травматерапия (EMDR).",
  },
  {
    id: "photo-1612349317150-e413f6a5b16d",
    name: "Данияр М.",
    role: "Семейный психотерапевт",
    since: "в практике с 2013 г.",
    bio: "Системная семейная терапия. Ведёт семейную программу.",
  },
  {
    id: "photo-1580489944761-15a19d654956",
    name: "Марина Т.",
    role: "Арт-терапевт",
    since: "в практике с 2015 г.",
    bio: "Работа через материал: глина, бумага, звук. Группы и индивидуально.",
  },
  {
    id: "photo-1544005313-94ddf0286df2",
    name: "Тимур А.",
    role: "Руководитель постреабилитационной программы",
    since: "с проектом с 2017 г.",
    bio: "Сопровождение после выписки, группы поддержки онлайн.",
  },
  {
    id: "photo-1551836022-d5d88e9218df",
    name: "Жанна Б.",
    role: "Социальный работник",
    since: "с проектом с 2018 г.",
    bio: "Юридические и бытовые вопросы возвращения в социум.",
  },
];

export function Team() {
  return (
    <section className="section-y bg-[var(--color-bg-alt)]/60">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2>Команда</h2>
          <Link
            href="/team"
            className="text-sm underline underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Вся команда и документы →
          </Link>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.slice(0, 6).map((m) => (
            <div key={m.name} className="flex gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-[var(--color-bg-alt)]">
                <Image
                  src={`https://images.unsplash.com/${m.id}?w=200&q=80`}
                  alt={`${m.role} ${m.name}`}
                  fill
                  className="object-cover grayscale"
                  sizes="80px"
                />
              </div>
              <div>
                <p className="font-medium">{m.name}</p>
                <p className="text-sm text-[var(--color-ink-soft)]">{m.role}</p>
                <p className="mt-0.5 text-xs text-[var(--color-ink-soft)]">
                  {m.since}
                </p>
                <p className="mt-2 text-sm">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
