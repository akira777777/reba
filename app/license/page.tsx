import type { Metadata } from "next";
import { FileText, Download, ExternalLink } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Лицензия и документы",
  description:
    "Лицензия Минздрава РК, регистрационные документы, сертификаты соответствия. Все PDF доступны для скачивания.",
};

const documents = [
  {
    title: "Лицензия Минздрава РК",
    meta: `${site.licenseNumber}, срок — бессрочно`,
    url: "/downloads/license.pdf",
  },
  {
    title: "Приложение к лицензии",
    meta: "Виды деятельности: наркология, мед. психология, психотерапия",
    url: "/downloads/license-appendix.pdf",
  },
  {
    title: "Свидетельство о гос. регистрации юр. лица",
    meta: "ТОО «Таулы Жолы», БИН XXXXXXXXXXXX",
    url: "/downloads/registration.pdf",
  },
  {
    title: "Заключение СЭС",
    meta: "Санитарно-эпидемиологическое соответствие",
    url: "/downloads/ses.pdf",
  },
  {
    title: "Пожарная безопасность",
    meta: "Акт проверки МЧС",
    url: "/downloads/fire.pdf",
  },
  {
    title: "Публичный договор оферты",
    meta: "Условия оказания услуг, редакция 2026",
    url: "/downloads/offer.pdf",
  },
];

export default function LicensePage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <h1>Лицензия и документы</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          Все документы — в формате PDF, открыты для скачивания. Проверить
          подлинность лицензии можно на сайте{" "}
          <a
            href="https://egov.kz/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            eGov.kz
          </a>{" "}
          по номеру.
        </p>

        <ul className="mt-14 flex flex-col gap-4">
          {documents.map((d) => (
            <li key={d.title}>
              <a
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-[var(--color-ink)]/10 p-6 transition hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-bg-alt)]/50"
              >
                <FileText
                  size={24}
                  className="mt-1 shrink-0 text-[var(--color-accent)]"
                  aria-hidden
                />
                <div className="flex-1">
                  <p className="font-medium">{d.title}</p>
                  <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                    {d.meta}
                  </p>
                </div>
                <Download
                  size={18}
                  className="shrink-0 text-[var(--color-ink-soft)] transition group-hover:text-[var(--color-accent)]"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>

        <aside className="mt-14 rounded-2xl bg-[var(--color-bg-alt)] p-8">
          <h3 className="!mt-0">Проверка подлинности</h3>
          <p className="mt-3 text-[var(--color-ink-soft)]">
            Если появились сомнения — отправьте запрос в Комитет медицинского и
            фармацевтического контроля МЗ РК. Официальный реестр лицензий —{" "}
            <a
              href="https://dari.kz/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4"
            >
              dari.kz <ExternalLink size={12} />
            </a>
            . Это правильная осторожность, не обида.
          </p>
        </aside>
      </div>
    </article>
  );
}
