import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, ExternalLink } from "lucide-react";

export const reviews = [
  {
    quote:
      "Самое сложное было уговорить сына поехать. Я думала, он сбежит в первый же день. Он остался. Сейчас ему 14 месяцев без срыва — и он сам каждые выходные звонит сюда своему наставнику.",
    who: "А.М., 58 лет, Алматы",
    role: "Мама подопечного · через 14 месяцев",
    verified: true,
  },
  {
    quote:
      "Я приехал думая, что «полежу три дня и хватит». Пробыл 60. Было тяжело. Но впервые не было стыдно рассказывать о том, что со мной происходит.",
    who: "Д.К., 34 года, Астана",
    role: "Выпускник программы 60 дней · 2024",
    verified: true,
  },
  {
    quote:
      "После выписки был срыв через 4 месяца. Вернулся. Никто не упрекнул. Это важно — что можно вернуться.",
    who: "С.Т., 41 год, Караганда",
    role: "Пациент · 2 года поддержки",
    verified: true,
  },
  {
    quote:
      "Семейная программа — это то, о чём я жалею, что не прошла раньше. Я думала, проблема в муже. Оказалось, мне тоже нужна была помощь.",
    who: "Г.Б., 47 лет, Алматы",
    role: "Супруга подопечного",
    verified: false,
  },
  {
    quote:
      "Поначалу раздражало, что всё размеренно: расписание, группы, разговоры. Сейчас понимаю — это и есть лечение. Без гонки.",
    who: "Р.Н., 29 лет, Шымкент",
    role: "Выпускник программы 30 дней",
    verified: true,
  },
];

export function Reviews() {
  return (
    <section className="section-y bg-[var(--color-bg-alt)]/60">
      <div className="container-x">
        <div className="max-w-3xl">
          <h2>Истории возвращения</h2>
          <p className="mt-4 text-sm text-[var(--color-ink-soft)]">
            Имена изменены, публикация с письменного согласия. Реабилитация —
            индивидуальный процесс, результат не гарантирован. Отзывы с пометкой{" "}
            <Badge tone="verified">
              <ShieldCheck size={10} /> Верифицирован
            </Badge>{" "}
            прошли внутреннюю модерацию (подтверждён факт прохождения
            программы). Смысл отзывов не редактируется.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <blockquote
              key={i}
              className="flex flex-col rounded-2xl bg-[var(--color-surface)] p-6"
            >
              <p className="text-[var(--color-ink)]">«{r.quote}»</p>
              <footer className="mt-5 border-t border-[var(--color-ink)]/10 pt-4">
                <p className="text-sm font-medium">{r.who}</p>
                <p className="text-xs text-[var(--color-ink-soft)]">{r.role}</p>
                {r.verified && (
                  <Badge tone="verified" className="mt-2">
                    <ShieldCheck size={10} /> Верифицирован
                  </Badge>
                )}
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 text-sm">
          <p className="text-[var(--color-ink-soft)]">
            Отзывы на внешних площадках мы не модерируем:
          </p>
          <a
            href="https://2gis.kz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4"
          >
            2GIS <ExternalLink size={12} />
          </a>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4"
          >
            Google Maps <ExternalLink size={12} />
          </a>
          <a
            href="https://yandex.kz/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4"
          >
            Yandex Карты <ExternalLink size={12} />
          </a>
        </div>

        <Link
          href="/reviews#criticism"
          className="mt-6 inline-block text-sm text-[var(--color-ink-soft)] underline underline-offset-4 hover:text-[var(--color-ink)]"
        >
          Что говорят о нас критично — и что мы изменили по итогам разбора →
        </Link>
      </div>
    </section>
  );
}
