import {
  ShieldCheck,
  BadgeCheck,
  Users,
  Clock,
  Stethoscope,
  Landmark,
} from "lucide-react";

const items = [
  { icon: ShieldCheck, label: "Полная анонимность" },
  { icon: BadgeCheck, label: "Лицензия Минздрава РК" },
  { icon: Users, label: "12 лет · более 2000 подопечных" },
  { icon: Clock, label: "Приём 24/7" },
  { icon: Stethoscope, label: "Супервизия клинических случаев" },
  { icon: Landmark, label: "Член проф. ассоциации" },
];

export function TrustBar() {
  return (
    <section className="border-y border-[var(--color-ink)]/10 bg-[var(--color-bg-alt)]">
      <div className="container-x grid grid-cols-2 gap-6 py-10 sm:grid-cols-3 lg:grid-cols-6">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-sm">
            <Icon
              size={22}
              className="shrink-0 text-[var(--color-accent)]"
              aria-hidden
            />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
