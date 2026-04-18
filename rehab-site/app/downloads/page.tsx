import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Чек-листы и гайды",
  description:
    "PDF-гайды для скачивания: чек-лист «Пора ли обращаться», подготовка к разговору с зависимым, что взять в стационар, план на первый срыв.",
};

const guides = [
  {
    title: "Чек-лист: пора ли обращаться",
    audience: "Для родственника",
    size: "2 стр. · PDF · 180 КБ",
    description:
      "10 вопросов, которые помогают отличить «бытовой эпизод» от начинающейся зависимости. Без самодиагноза — только поводы для консультации.",
    url: "/downloads/check-when-to-call.pdf",
  },
  {
    title: "Как подготовиться к разговору",
    audience: "Для родственника",
    size: "4 стр. · PDF · 260 КБ",
    description:
      "Схема разговора с зависимым на основе мотивационного интервью. Что сказать, что не сказать, как реагировать на ожидаемые ответы.",
    url: "/downloads/guide-conversation.pdf",
  },
  {
    title: "Что взять с собой в стационар",
    audience: "Для пациента",
    size: "1 стр. · PDF · 120 КБ",
    description:
      "Простой список: документы, одежда, личные лекарства, что не брать. Печатается на один лист.",
    url: "/downloads/checklist-packing.pdf",
  },
  {
    title: "План на первый срыв",
    audience: "Для выпускника и его семьи",
    size: "3 стр. · PDF · 210 КБ",
    description:
      "Что делать в первые 2 часа, в первый день, в первую неделю. Контакты, которые должны быть под рукой. Шаблон — доработать со своим терапевтом.",
    url: "/downloads/relapse-plan.pdf",
  },
];

export default function DownloadsPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <h1>Чек-листы и гайды</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          Короткие PDF для скачивания. Не заменяют консультацию специалиста — но
          помогают не забыть важное и сохраняют структуру в моменте, когда голова
          работает плохо.
        </p>

        <ul className="mt-12 flex flex-col gap-4">
          {guides.map((g) => (
            <li key={g.url}>
              <a
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="group flex gap-4 rounded-2xl border border-[var(--color-ink)]/10 p-6 transition hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-bg-alt)]/50"
              >
                <FileText
                  size={24}
                  className="mt-1 shrink-0 text-[var(--color-accent)]"
                  aria-hidden
                />
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
                    {g.audience}
                  </p>
                  <p className="mt-1 font-medium">{g.title}</p>
                  <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                    {g.description}
                  </p>
                  <p className="mt-2 text-xs text-[var(--color-ink-soft)]">
                    {g.size}
                  </p>
                </div>
                <Download
                  size={18}
                  className="mt-1 shrink-0 text-[var(--color-ink-soft)] transition group-hover:text-[var(--color-accent)]"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>

        <aside className="mt-14 rounded-2xl bg-[var(--color-bg-alt)] p-6 text-sm text-[var(--color-ink-soft)]">
          Скачать можно без оставления email. Мы не собираем статистику
          конкретных загрузок на уровне персональных данных.
        </aside>
      </div>
    </article>
  );
}
