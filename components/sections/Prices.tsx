import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "30 дней",
    priceFrom: "от ₸ XXX 000",
    included: [
      "Проживание в 1–2-местной комнате",
      "4-разовое питание",
      "Индивидуальная и групповая терапия",
      "Медикаменты по показаниям",
    ],
  },
  {
    name: "60 дней",
    priceFrom: "от ₸ XXX 000",
    featured: true,
    included: [
      "Всё из программы 30 дней",
      "Углублённая работа с травмой (EMDR)",
      "Семейные сессии (по необходимости)",
      "План постреабилитации",
    ],
  },
  {
    name: "90 дней",
    priceFrom: "от ₸ XXX 000",
    included: [
      "Всё из программы 60 дней",
      "Расширенная трудотерапия",
      "Сопровождение на выходе в социум",
      "3 месяца амбулаторного ведения бесплатно",
    ],
  },
];

export function Prices() {
  return (
    <section className="section-y" id="prices">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2>Стоимость</h2>
            <p className="mt-4 text-[var(--color-ink-soft)]">
              Прозрачно и без скрытых доплат. Что входит в пакет — то и включено.
            </p>
          </div>
          <Link
            href="/prices"
            className="text-sm underline underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Полный прайс и политика возврата →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-2xl p-8 ${
                p.featured
                  ? "bg-[var(--color-ink)] text-[var(--color-bg)]"
                  : "bg-[var(--color-surface)]"
              }`}
            >
              <p className="font-serif text-2xl">{p.name}</p>
              <p
                className={`mt-2 text-lg ${p.featured ? "" : "text-[var(--color-ink-soft)]"}`}
              >
                {p.priceFrom}
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm">
                {p.included.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${p.featured ? "text-[var(--color-accent-soft)]" : "text-[var(--color-accent)]"}`}
                      aria-hidden
                    />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-[var(--color-ink-soft)]">
          Цены указаны за весь курс. Способы оплаты: карта, банковский перевод,
          рассрочка Halyk / Kaspi. Политика возврата — с конкретными суммами,
          не «по договорённости», — на странице <Link href="/prices" className="underline">стоимости</Link>.
        </p>
      </div>
    </section>
  );
}
