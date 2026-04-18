import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { articles, articlesBySlug } from "@/lib/articles";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesBySlug[slug];
  if (!article) return { title: "Статья не найдена" };
  return {
    title: article.title,
    description: article.description,
  };
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articlesBySlug[slug];
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author,
      jobTitle: article.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };

  return (
    <article className="section-y">
      <div className="container-x max-w-2xl">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-accent)]"
        >
          <ArrowLeft size={14} aria-hidden /> Все статьи
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
          <span className="rounded-full bg-[var(--color-bg-alt)] px-3 py-1">
            {article.tag}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} aria-hidden /> {article.readingTime} мин
          </span>
          <span>{formatDate(article.publishedAt)}</span>
        </div>

        <h1 className="mt-4">{article.title}</h1>
        <p className="mt-4 text-[var(--color-ink-soft)]">
          {article.author}, {article.authorRole}
        </p>

        <div className="mt-10 flex flex-col gap-6 text-lg leading-relaxed">
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <aside className="mt-16 rounded-2xl bg-[var(--color-bg-alt)] p-6 text-sm text-[var(--color-ink-soft)]">
          Материал носит информационный характер и не заменяет консультацию
          специалиста. Если ситуация требует вмешательства — позвоните по линии
          24/7: <a href={`tel:${site.phoneEmergencyTel}`} className="underline">{site.phoneEmergency}</a>.
        </aside>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </div>
    </article>
  );
}
