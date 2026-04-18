import Image from "next/image";
import { Phone, MessageCircle, Send } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { site } from "@/lib/site";

export function ContactCTA() {
  return (
    <section
      id="contact-form"
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1920&q=80"
          alt="Горы на рассвете"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(31,42,32,0.9) 0%, rgba(31,42,32,0.75) 100%)",
          }}
        />
      </div>

      <div className="container-x py-24 text-[var(--color-bg)] lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[var(--color-bg)]">
              Первый шаг — самый трудный.
              <br />
              Мы рядом.
            </h2>
            <p className="mt-6 max-w-md text-[var(--color-bg)]/85">
              Позвоните или оставьте заявку. Мы перезвоним в течение 15 минут.
              Ни один звонок не обязывает вас ни к чему.
            </p>

            <ul className="mt-10 flex flex-col gap-4 text-sm">
              <li>
                <a
                  href={`tel:${site.phoneEmergencyTel}`}
                  className="inline-flex items-center gap-3 hover:text-[var(--color-accent-soft)]"
                >
                  <Phone size={18} aria-hidden /> {site.phoneEmergency}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-[var(--color-accent-soft)]"
                >
                  <MessageCircle size={18} aria-hidden /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={site.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-[var(--color-accent-soft)]"
                >
                  <Send size={18} aria-hidden /> Telegram
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[var(--color-bg)] p-6 text-[var(--color-ink)] sm:p-8">
            <LeadForm variant="anonymous" />
          </div>
        </div>
      </div>
    </section>
  );
}
