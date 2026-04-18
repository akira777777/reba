import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { stories, storiesBySlug } from "@/lib/stories";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = storiesBySlug[slug];
  if (!story) return { title: "История не найдена" };
  return { title: story.title, description: story.subtitle };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = storiesBySlug[slug];
  if (!story) notFound();

  return (
    <article className="section-y">
      <div className="container-x max-w-2xl">
        <Link
          href="/reviews"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-accent)]"
        >
          <ArrowLeft size={14} aria-hidden /> Отзывы и истории
        </Link>

        <p className="mt-10 text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
          История
        </p>
        <h1 className="mt-2">{story.title}</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          {story.subtitle}
        </p>

        <p className="mt-8 text-sm text-[var(--color-ink-soft)]">
          Рассказывает: <strong className="text-[var(--color-ink)]">{story.narrator}</strong>.{" "}
          {story.about}
        </p>

        <div className="mt-12 flex flex-col gap-10">
          {story.body.map((section, i) => (
            <section key={i}>
              {section.heading && (
                <h2 className="!mt-0">{section.heading}</h2>
              )}
              <p className="mt-4 text-lg leading-relaxed">{section.text}</p>
            </section>
          ))}
        </div>

        <aside className="mt-16 rounded-2xl bg-[var(--color-bg-alt)] p-6 text-sm text-[var(--color-ink-soft)]">
          Эта история — один частный случай, а не универсальный сценарий.
          Результаты программы зависят от множества факторов и не гарантируются.
          Если узнаёте свою ситуацию — позвоните по линии 24/7:{" "}
          <a href={`tel:${site.phoneEmergencyTel}`} className="underline">
            {site.phoneEmergency}
          </a>
          .
        </aside>
      </div>
    </article>
  );
}
