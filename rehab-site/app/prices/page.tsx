import type { Metadata } from "next";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Стоимость и условия возврата",
  description:
    "Прозрачный прайс: детокс, реабилитация 30/60/90 дней, семейная, постреабилитация. Конкретные суммы возврата при отказе. Без скрытых доплат.",
};

const plans = [
  {
    name: "Детоксикация",
    range: "5–10 дней",
    priceFrom: "от 18 000 ₸ / сутки",
    included: [
      "Круглосуточное медицинское наблюдение",
      "Инфузии и медикаменты по показаниям",
      "Питание, проживание 1–2 человека в комнате",
      "Первичная консультация психотерапевта",
    ],
  },
  {
    name: "Реабилитация 30 дней",
    range: "стационарно",
    priceFrom: "от 850 000 ₸",
    included: [
      "Проживание и питание",
      "Индивидуальная терапия 2 × в неделю",
      "Группы 5 × в неделю",
      "Медицинское сопровождение",
    ],
  },
  {
    name: "Реабилитация 60 дней",
    range: "стационарно + аftercare включён",
    priceFrom: "от 1 550 000 ₸",
    featured: true,
    included: [
      "Всё из программы 30 дней",
      "EMDR при травме (по показаниям)",
      "Семейные сессии",
      "12 месяцев постреабилитации включены",
    ],
  },
  {
    name: "Реабилитация 90 дней",
    range: "стационарно + aftercare включён",
    priceFrom: "от 2 150 000 ₸",
    included: [
      "Всё из программы 60 дней",
      "Расширенная трудо- и арт-терапия",
      "Сопровождение возвращения в социум",
      "Приоритетный доступ к кризисной линии",
    ],
  },
  {
    name: "Семейная программа",
    range: "интенсив или 3 мес. амбулаторно",
    priceFrom: "от 180 000 ₸",
    included: [
      "Индивидуальные сессии семейного терапевта",
      "Группа созависимых",
      "Обучение методам MI для разговора с зависимым",
      "Возможен онлайн-формат",
    ],
  },
  {
    name: "Постреабилитация (отдельно)",
    range: "12 месяцев",
    priceFrom: "180 000 ₸",
    included: [
      "Еженедельные группы выпускников",
      "Индивидуальные сессии по запросу",
      "Доступ к кризисной линии",
      "Квартальные встречи в центре",
    ],
  },
];

const refunds = [
  {
    when: "Отказ в день заезда",
    amount: "Возврат 90%",
    note: "Удерживается стоимость первичного осмотра и подготовки места.",
  },
  {
    when: "Отказ в течение 1–3 дней",
    amount: "Возврат 70%",
    note: "Стоимость фактически проведённых дней + 15% орг. расходов.",
  },
  {
    when: "Отказ на 4–7 день",
    amount: "Возврат 50%",
    note: "Стоимость проведённых дней + 20% орг. расходов.",
  },
  {
    when: "Отказ после 7 дня",
    amount: "Возврат пропорционально остатку",
    note: "За вычетом 20% орг. расходов. Согласно подписанному договору.",
  },
];

export default function PricesPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-5xl">
        <h1>Стоимость</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-ink-soft)]">
          Цены фиксированные, указываются в договоре до заезда. Никаких
          «доплат по ходу» за стандартный протокол. Если в вашем случае нужны
          дополнительные медикаменты или узкий специалист — согласуем отдельно
          и заранее, а не постфактум.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-2xl p-8 ${
                p.featured
                  ? "bg-[var(--color-ink)] text-[var(--color-bg)]"
                  : "border border-[var(--color-ink)]/10"
              }`}
            >
              <span
                className={`text-xs uppercase tracking-[0.18em] ${
                  p.featured
                    ? "text-[var(--color-accent-soft)]"
                    : "text-[var(--color-ink-soft)]"
                }`}
              >
                {p.range}
              </span>
              <p className="mt-2 font-serif text-2xl">{p.name}</p>
              <p
                className={`mt-2 text-lg ${
                  p.featured ? "" : "text-[var(--color-ink-soft)]"
                }`}
              >
                {p.priceFrom}
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm">
                {p.included.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${
                        p.featured
                          ? "text-[var(--color-accent-soft)]"
                          : "text-[var(--color-accent)]"
                      }`}
                      aria-hidden
                    />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <section id="refund" className="mt-20">
          <h2>Политика возврата</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Конкретные суммы, а не «по договорённости». Всё прописано в
            договоре, который вы подписываете до оплаты.
          </p>

          <ul className="mt-8 flex flex-col gap-0 divide-y divide-[var(--color-ink)]/10 border-y border-[var(--color-ink)]/10">
            {refunds.map((r) => (
              <li
                key={r.when}
                className="grid gap-2 py-5 sm:grid-cols-[1.2fr_0.8fr_2fr]"
              >
                <span className="font-medium">{r.when}</span>
                <span className="text-[var(--color-accent)]">{r.amount}</span>
                <span className="text-sm text-[var(--color-ink-soft)]">
                  {r.note}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2>Способы оплаты</h2>
          <ul className="mt-6 flex flex-col gap-3 text-[var(--color-ink-soft)]">
            <li>Банковская карта (Visa, Mastercard) на территории центра</li>
            <li>Безналичный перевод для юр. лиц — по счёту</li>
            <li>Рассрочка Halyk 0–0–12 / Kaspi Red (по предварительной заявке в банк)</li>
            <li>
              Квитанции и закрывающие документы — в бухгалтерии, без задержек
            </li>
          </ul>
        </section>

        <aside className="mt-16 rounded-2xl bg-[var(--color-bg-alt)] p-8">
          <h3 className="!mt-0">Если денег не хватает</h3>
          <p className="mt-3 text-[var(--color-ink-soft)]">
            Скажите прямо. У нас есть ограниченное количество мест по сниженной
            стоимости (для социально уязвимых случаев — ветераны, многодетные,
            молодёжь до 21 года без поддержки семьи). Условия — индивидуально,
            по запросу. Мы не повышаем цену «с учётом ваших возможностей» — это
            неэтично.
          </p>
        </aside>
      </div>
    </article>
  );
}
