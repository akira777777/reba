import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--color-ink)]/10 bg-[var(--color-bg-alt)]">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl">{site.name}</p>
          <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
            {site.address}
          </p>
          <a
            href={`tel:${site.phoneEmergencyTel}`}
            className="mt-3 block text-sm font-medium"
          >
            {site.phoneEmergency}
          </a>
          <p className="mt-1 text-xs text-[var(--color-ink-soft)]">
            Круглосуточно, без выходных
          </p>
        </div>

        <FooterCol
          title="Программы"
          links={[
            { href: "/programs/detox", label: "Детоксикация" },
            { href: "/programs/rehabilitation", label: "Реабилитация" },
            { href: "/programs/family", label: "Семейная" },
            { href: "/programs/aftercare", label: "Постреабилитация" },
          ]}
        />

        <FooterCol
          title="Центр"
          links={[
            { href: "/about", label: "О нас" },
            { href: "/team", label: "Команда" },
            { href: "/methods", label: "Методика" },
            { href: "/articles", label: "Статьи" },
            { href: "/reviews", label: "Отзывы" },
            { href: "/gallery", label: "Галерея" },
            { href: "/contacts", label: "Контакты" },
          ]}
        />

        <FooterCol
          title="Документы"
          links={[
            { href: "/license", label: "Лицензия Минздрава РК" },
            { href: "/ethics", label: "Этический кодекс" },
            { href: "/privacy", label: "Политика конфиденциальности" },
            { href: "/prices", label: "Договор-оферта" },
            { href: "/glossary", label: "Глоссарий" },
          ]}
        />
      </div>

      <div className="border-t border-[var(--color-ink)]/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-[var(--color-ink-soft)] sm:flex-row sm:items-center sm:justify-between">
          <span>
            ТОО «{site.name}» · БИН XXXXXXXXXXXX · Лицензия Минздрава РК&nbsp;
            {site.licenseNumber}
          </span>
          <span>© {year}. Все права защищены.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="mb-3 text-xs uppercase tracking-wider text-[var(--color-ink-soft)]">
        {title}
      </p>
      <ul className="flex flex-col gap-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
