import Link from "next/link";

const items = [
  {
    myth: "Зависимость — это слабость воли",
    fact: "Хроническое заболевание с нейробиологической основой. Воля нужна, но одной её недостаточно.",
  },
  {
    myth: "Детокс = лечение",
    fact: "Снятие абстиненции — только первый этап. Без психотерапии и реабилитации срыв вероятен в первые недели.",
  },
  {
    myth: "Кодирование решает проблему",
    fact: "Отдельные методы дают краткосрочный эффект, но длительной ремиссии без комплексной программы — недостаточно доказательств.",
  },
  {
    myth: "Созависимый родственник ни при чём",
    fact: "Созависимость — собственное состояние со своей динамикой, лечится отдельно. Родные не виноваты, но без них система рецидивирует.",
  },
];

export function Myths() {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2>Что часто понимают неправильно</h2>
          <p className="mt-4 text-lg text-[var(--color-ink-soft)]">
            Зависимость окружена мифами. От них больше вреда, чем пользы.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((it) => (
            <div
              key={it.myth}
              className="grid gap-4 rounded-2xl bg-[var(--color-surface)] p-6 md:grid-cols-[1fr_1fr]"
            >
              <div className="border-b border-[var(--color-ink)]/10 pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-5">
                <p className="mb-2 text-xs uppercase tracking-wider text-[var(--color-danger)]">
                  Миф
                </p>
                <p className="text-lg text-[var(--color-ink-soft)] line-through decoration-[var(--color-danger)]/60">
                  {it.myth}
                </p>
              </div>
              <div className="md:pl-5">
                <p className="mb-2 text-xs uppercase tracking-wider text-[var(--color-accent)]">
                  Факт
                </p>
                <p>{it.fact}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/articles"
            className="text-sm underline underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Разобраться подробнее — читать статьи →
          </Link>
        </div>
      </div>
    </section>
  );
}
