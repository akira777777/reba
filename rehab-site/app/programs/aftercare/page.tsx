import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Постреабилитация",
  description:
    "Первый год после выписки — самый важный. Группы поддержки, сопровождение терапевта, планирование срыва, связь с семьёй.",
};

const modules = [
  {
    title: "Еженедельная группа выпускников",
    body: "Формат взаимопомощи. Открытая для тех, кто прошёл стационар; закрытая сопровождающая — с ведущим психологом. Можно и в онлайн-формате.",
  },
  {
    title: "Индивидуальные сессии с терапевтом",
    body: "Раз в 2 недели в первые 3 месяца, далее — по запросу. Сопровождение того же специалиста, что вёл стационар.",
  },
  {
    title: "Кризисная линия для выпускников",
    body: "Отдельный номер, отвечает дежурный психолог. Не скорая — для моментов, когда «пока не сорвался, но уже думаю».",
  },
  {
    title: "Квартальные «дни возвращения»",
    body: "Раз в 3 месяца — встреча выпускников в центре. Не обязательна, но помогает поддерживать контакт с сообществом.",
  },
];

export default function AftercarePage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
          Программа
        </span>
        <h1 className="mt-2">Постреабилитация</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          После выписки начинается самое сложное: привычная среда, старые
          маршруты, те же знакомые. Исследования сходятся в одном — риск срыва
          максимален в первые 90 дней, значимым остаётся весь первый год.
          Постреабилитация — это не «допуслуга». Это то, ради чего вся
          предыдущая работа имеет смысл.
        </p>

        <section className="mt-14">
          <h2>Что входит в первый год</h2>
          <ul className="mt-8 flex flex-col gap-5">
            {modules.map((m) => (
              <li
                key={m.title}
                className="flex gap-4 rounded-2xl border border-[var(--color-ink)]/10 p-6"
              >
                <CalendarDays
                  size={22}
                  className="mt-1 shrink-0 text-[var(--color-accent)]"
                  aria-hidden
                />
                <div>
                  <h3 className="!mt-0">{m.title}</h3>
                  <p className="mt-2 text-[var(--color-ink-soft)]">{m.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2>Если случился срыв</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Срыв — не катастрофа и не повод исчезнуть. Это часть хронического
            заболевания, а не провал воли. Первый шаг — вернуться на связь с
            терапевтом как можно раньше, в идеале — в первый же день. Возврат в
            стационар иногда нужен на 7–14 дней, иногда достаточно усиления
            амбулаторного сопровождения. Решаем по ситуации, без морализаторства.
          </p>
        </section>

        <section className="mt-14">
          <h2>Для родственников — параллельно</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Первый год после выписки — это нагрузка и на семью. Мы рекомендуем
            параллельно проходить{" "}
            <Link href="/programs/family" className="underline">
              семейную программу
            </Link>{" "}
            хотя бы в амбулаторном формате.
          </p>
        </section>

        <div className="mt-14 rounded-2xl bg-[var(--color-bg-alt)] p-8">
          <h3 className="!mt-0">Стоимость</h3>
          <p className="mt-3 text-[var(--color-ink-soft)]">
            Включена в пакеты реабилитации 60 и 90 дней. Отдельно — 180 000 ₸ за
            год (фиксированная сумма, без скрытых оплат).
          </p>
          <Button href="/prices" variant="outline" className="mt-5">
            Посмотреть прайс
          </Button>
        </div>
      </div>
    </article>
  );
}
