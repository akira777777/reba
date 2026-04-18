import type { Metadata } from "next";
import Image from "next/image";
import { FileText, GraduationCap, BadgeCheck } from "lucide-react";
import { team } from "@/components/sections/Team";

export const metadata: Metadata = {
  title: "Команда",
  description:
    "Врачи-наркологи, клинические психологи, семейные терапевты. Образование, сертификаты и стаж — с возможностью проверить каждый документ.",
};

type Member = (typeof team)[number] & {
  education?: string[];
  certifications?: string[];
  membership?: string[];
};

const extended: Member[] = team.map((m) => ({
  ...m,
  education: [
    "Высшее медицинское / психологическое — базовый диплом (placeholder)",
    "Ординатура / магистратура — специализация (placeholder)",
  ],
  certifications: [
    "Сертификат по КПТ (Beck Institute, placeholder)",
    "Повышение квалификации — 2023 (placeholder)",
  ],
  membership: ["Член профильной ассоциации РК (placeholder)"],
}));

export default function TeamPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-5xl">
        <h1>Команда</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-ink-soft)]">
          Команда — 18 специалистов. Ниже — ключевые клинические роли. У каждого
          видны образование, сертификаты и членство в ассоциациях. Сканы
          документов открываются при клике (пока placeholder).
        </p>

        <ul className="mt-14 flex flex-col gap-10">
          {extended.map((m) => (
            <li
              key={m.name}
              className="grid gap-8 rounded-2xl border border-[var(--color-ink)]/10 p-6 sm:grid-cols-[160px_1fr] sm:p-8"
            >
              <div className="relative aspect-square w-40 overflow-hidden rounded-2xl bg-[var(--color-bg-alt)]">
                <Image
                  src={`https://images.unsplash.com/${m.id}?w=320&q=80`}
                  alt={`${m.role} ${m.name}`}
                  fill
                  className="object-cover grayscale"
                  sizes="160px"
                />
              </div>

              <div>
                <h2 className="!mt-0">{m.name}</h2>
                <p className="mt-1 text-[var(--color-ink-soft)]">{m.role}</p>
                <p className="mt-0.5 text-sm text-[var(--color-ink-soft)]">
                  {m.since}
                </p>
                <p className="mt-4">{m.bio}</p>

                <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="flex items-center gap-2 font-medium">
                      <GraduationCap
                        size={16}
                        className="text-[var(--color-accent)]"
                        aria-hidden
                      />
                      Образование
                    </dt>
                    <ul className="mt-2 flex flex-col gap-1 text-[var(--color-ink-soft)]">
                      {m.education?.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 font-medium">
                      <FileText
                        size={16}
                        className="text-[var(--color-accent)]"
                        aria-hidden
                      />
                      Сертификаты
                    </dt>
                    <ul className="mt-2 flex flex-col gap-1 text-[var(--color-ink-soft)]">
                      {m.certifications?.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 font-medium">
                      <BadgeCheck
                        size={16}
                        className="text-[var(--color-accent)]"
                        aria-hidden
                      />
                      Членство
                    </dt>
                    <ul className="mt-2 flex flex-col gap-1 text-[var(--color-ink-soft)]">
                      {m.membership?.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>

        <aside className="mt-16 rounded-2xl bg-[var(--color-bg-alt)] p-8">
          <h3 className="!mt-0">Супервизия</h3>
          <p className="mt-3 text-[var(--color-ink-soft)]">
            Каждый клинический случай разбирается на супервизии — раз в неделю,
            внешним супервизором. Это стандарт, а не исключение. Без супервизии
            терапевт теряет нейтральность и начинает работать «на автомате», что
            в наркологии особенно опасно.
          </p>
        </aside>
      </div>
    </article>
  );
}
