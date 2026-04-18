import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Статьи",
  description:
    "Статьи и гайды о зависимости — для родственников, пациентов и тех, кто после выписки. Без SEO-водянки, с подписью автора.",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function ArticlesPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-5xl">
        <h1>Статьи</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-ink-soft)]">
          Материалы от команды центра. Каждую статью пишет конкретный
          специалист, указана дата и время чтения. Если у вас есть вопрос, на
          который нет статьи — напишите нам, учтём в редакционном плане.
        </p>

        <ul className="mt-14 flex flex-col gap-8">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/articles/${a.slug}`}
                className="group block rounded-2xl border border-[var(--color-ink)]/10 p-6 transition hover:border-[var(--color-accent)]/40 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
                  <span className="rounded-full bg-[var(--color-bg-alt)] px-3 py-1">
                    {a.tag}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} aria-hidden /> {a.readingTime} мин
                  </span>
                  <span>{formatDate(a.publishedAt)}</span>
                </div>
                <h2 className="!mt-4">{a.title}</h2>
                <p className="mt-3 text-[var(--color-ink-soft)]">
                  {a.description}
                </p>
                <p className="mt-4 text-sm text-[var(--color-ink-soft)]">
                  {a.author}, {a.authorRole}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--color-accent)]">
                  Читать{" "}
                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
