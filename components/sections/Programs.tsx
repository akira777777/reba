import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ArrowUpRight } from "lucide-react";

const programs = [
  {
    slug: "detox",
    title: "Детоксикация",
    duration: "5–10 дней",
    body: "Снятие абстиненции под наблюдением врача-нарколога. Медикаментозная поддержка, круглосуточный мониторинг.",
    priceFrom: "от ₸ XXX 000",
  },
  {
    slug: "rehabilitation",
    title: "Реабилитация",
    duration: "30 / 60 / 90 дней",
    body: "Стационарная программа: психотерапия, группы, ЛФК, трудотерапия. Индивидуальный план под каждого.",
    priceFrom: "от ₸ XXX 000",
  },
  {
    slug: "family",
    title: "Семейная программа",
    duration: "5 дней",
    body: "Для созависимых родственников. Отдельный модуль, не в одном помещении с пациентом.",
    priceFrom: "от ₸ XXX 000",
  },
  {
    slug: "aftercare",
    title: "Постреабилитация",
    duration: "6–12 месяцев",
    body: "Амбулаторное сопровождение после выписки, группы поддержки, работа с психологом онлайн.",
    priceFrom: "от ₸ XXX 000 / мес",
  },
];

export function Programs() {
  return (
    <section className="section-y" id="programs">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2>Как устроено лечение</h2>
          <p className="mt-4 text-lg text-[var(--color-ink-soft)]">
            Не одна универсальная схема — четыре этапа. Можно начать с любого в
            зависимости от состояния.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {programs.map((p) => (
            <Link
              key={p.slug}
              href={`/programs/${p.slug}`}
              className="group block"
            >
              <Card className="flex h-full flex-col p-8 transition group-hover:-translate-y-1 group-hover:shadow-lg">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl">{p.title}</h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                      {p.duration}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="shrink-0 text-[var(--color-accent)]"
                    size={22}
                    aria-hidden
                  />
                </div>
                <p className="mt-5 text-[var(--color-ink-soft)]">{p.body}</p>
                <p className="mt-6 text-sm font-medium">{p.priceFrom}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
