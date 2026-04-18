import Link from "next/link";
import { FileText, Download } from "lucide-react";

const docs = [
  {
    title: "Лицензия Минздрава РК на медицинскую деятельность",
    meta: "Наркология, психиатрия · выдана XX.XX.20XX",
    file: "/downloads/license-minzdrav.pdf",
  },
  {
    title: "Свидетельство о государственной регистрации",
    meta: "ТОО · БИН XXXXXXXXXXXX",
    file: "/downloads/registration.pdf",
  },
  {
    title: "Сертификат пожарной безопасности",
    meta: "Действителен до XX.XX.20XX",
    file: "/downloads/fire-safety.pdf",
  },
  {
    title: "Сертификаты повышения квалификации главного врача",
    meta: "2019 · 2021 · 2023",
    file: "/downloads/cme-chief.pdf",
  },
  {
    title: "Членство в проф. ассоциации",
    meta: "Казахстанская ассоциация наркологов",
    file: "/downloads/association.pdf",
  },
  {
    title: "Типовой договор-оферта",
    meta: "Редакция от XX.XX.20XX",
    file: "/downloads/offer.pdf",
  },
];

const ethics = [
  "Не удерживаем пациента против воли — кроме документированных медицинских показаний.",
  "Не передаём данные третьим лицам без письменного согласия пациента — даже работодателю или родственникам.",
  "Процедура жалоб: руководитель клиники → независимый омбудсмен → Минздрав РК.",
];

export function Documents() {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2>Документы — как есть</h2>
          <p className="mt-4 text-lg text-[var(--color-ink-soft)]">
            Каждый документ можно открыть и скачать. Без размытых сканов.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((d) => (
            <a
              key={d.title}
              href={d.file}
              className="group flex items-start gap-4 rounded-2xl border border-[var(--color-ink)]/10 bg-[var(--color-surface)] p-5 transition hover:border-[var(--color-accent)]/50"
            >
              <FileText
                size={28}
                className="shrink-0 text-[var(--color-gold)]"
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium leading-snug">{d.title}</p>
                <p className="mt-1 text-xs text-[var(--color-ink-soft)]">
                  {d.meta}
                </p>
                <p className="mt-3 inline-flex items-center gap-1 text-xs text-[var(--color-accent)]">
                  <Download size={12} aria-hidden /> Открыть PDF
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-[var(--color-accent)] p-8 text-[var(--color-bg)] lg:p-12">
          <h3 className="font-serif text-2xl text-[var(--color-bg)]">
            Этика и прозрачность
          </h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {ethics.map((e) => (
              <li
                key={e}
                className="text-sm leading-relaxed text-[var(--color-bg)]/90"
              >
                {e}
              </li>
            ))}
          </ul>
          <Link
            href="/ethics"
            className="mt-8 inline-block text-sm underline underline-offset-4"
          >
            Полный этический кодекс →
          </Link>
        </div>
      </div>
    </section>
  );
}
