import Link from "next/link";
import {
  Brain,
  MessageCircle,
  Users,
  Palette,
  Activity,
  Home as HomeIcon,
} from "lucide-react";

const methods = [
  {
    icon: Brain,
    title: "КПТ",
    body: "Когнитивно-поведенческая терапия. Работа с убеждениями, триггерами и устойчивыми паттернами.",
  },
  {
    icon: MessageCircle,
    title: "Мотивационное интервьюирование",
    body: "Без давления и убеждений — о том, как находить собственные причины для изменений.",
  },
  {
    icon: Users,
    title: "12 шагов",
    body: "По желанию, не навязывается. Опция для тех, кому близок формат сообщества.",
  },
  {
    icon: Palette,
    title: "Арт- и трудотерапия",
    body: "Проживание состояний через действие, не только через разговор.",
  },
  {
    icon: Activity,
    title: "Работа с травмой (EMDR)",
    body: "Для ситуаций, где зависимость — следствие непрожитого травматического опыта.",
  },
  {
    icon: HomeIcon,
    title: "Семейная системная терапия",
    body: "Зависимость живёт в системе отношений. Работаем со всей семьёй, не только с пациентом.",
  },
];

export function Methods() {
  return (
    <section className="section-y bg-[var(--color-bg-alt)]/60">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl">На чём строится работа</h2>
          <Link
            href="/methods"
            className="text-sm underline underline-offset-4 hover:text-[var(--color-accent)]"
          >
            Подробнее о методике →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {methods.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-[var(--color-ink)]/10 p-6"
            >
              <Icon
                size={24}
                className="text-[var(--color-accent)]"
                aria-hidden
              />
              <h3 className="mt-4 font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
