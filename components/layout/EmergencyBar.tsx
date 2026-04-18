import { Phone, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export function EmergencyBar() {
  return (
    <div
      className="sticky top-0 z-40 bg-[var(--color-ink)] text-[var(--color-bg)]"
      role="region"
      aria-label="Экстренная линия"
    >
      <div className="container-x flex items-center justify-between gap-4 py-2 text-sm">
        <a
          href={`tel:${site.phoneEmergencyTel}`}
          className="flex items-center gap-2 hover:text-[var(--color-accent-soft)]"
        >
          <Phone size={16} aria-hidden />
          <span className="hidden sm:inline">
            Экстренная линия 24/7 —&nbsp;
          </span>
          <strong className="font-medium">{site.phoneEmergency}</strong>
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 text-xs hover:text-[var(--color-accent-soft)] sm:flex"
          aria-label="Написать в WhatsApp"
        >
          <MessageCircle size={16} aria-hidden />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
