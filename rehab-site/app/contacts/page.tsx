import type { Metadata } from "next";
import { Phone, MessageCircle, Send, Mail, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import { LeadForm } from "@/components/forms/LeadForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Линия 24/7, WhatsApp, Telegram, e-mail. Адрес центра и как добраться. Форма обратной связи — анонимно.",
};

export default function ContactsPage() {
  return (
    <article className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <h1>Контакты</h1>
          <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
            Звонок ни к чему не обязывает. Мы не ведём «продающие скрипты», не
            передаём ваш номер на сторонние колл-центры.
          </p>

          <ul className="mt-10 flex flex-col gap-5 text-sm">
            <li className="flex items-start gap-3">
              <Phone
                size={20}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <div>
                <a
                  href={`tel:${site.phoneEmergencyTel}`}
                  className="text-lg font-medium hover:text-[var(--color-accent)]"
                >
                  {site.phoneEmergency}
                </a>
                <p className="text-xs text-[var(--color-ink-soft)]">
                  Линия 24/7. Врач-нарколог оценит ситуацию по телефону.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle
                size={20}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <div>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent)]"
                >
                  WhatsApp
                </a>
                <p className="text-xs text-[var(--color-ink-soft)]">
                  Удобно, если нельзя говорить вслух.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Send
                size={20}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <div>
                <a
                  href={site.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent)]"
                >
                  Telegram
                </a>
                <p className="text-xs text-[var(--color-ink-soft)]">
                  Канал центра, статьи, расписание открытых групп.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail
                size={20}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <div>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-[var(--color-accent)]"
                >
                  {site.email}
                </a>
                <p className="text-xs text-[var(--color-ink-soft)]">
                  Для официальных запросов, СМИ, партнёров.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin
                size={20}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <div>
                {site.address}
                <p className="text-xs text-[var(--color-ink-soft)]">
                  Точные координаты и проезд — после подтверждения записи.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock
                size={20}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden
              />
              <div>
                <span className="font-medium">Амбулаторный приём:</span> пн–сб,
                9:00–18:00
                <p className="text-xs text-[var(--color-ink-soft)]">
                  Экскурсия по центру — по предварительной записи.
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-12 rounded-2xl bg-[var(--color-bg-alt)] p-6 text-sm">
            <p className="font-medium">Реквизиты</p>
            <p className="mt-2 text-[var(--color-ink-soft)]">
              ТОО «Таулы Жолы» · БИН XXXXXXXXXXXX · Лицензия Минздрава РК{" "}
              {site.licenseNumber}
            </p>
            <p className="mt-2 text-[var(--color-ink-soft)]">
              Полный реестр документов —{" "}
              <Link href="/license" className="underline">
                /license
              </Link>
              .
            </p>
          </div>
        </div>

        <div id="form">
          <div className="rounded-2xl border border-[var(--color-ink)]/10 p-6 sm:p-8">
            <h2 className="!mt-0">Оставьте заявку</h2>
            <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
              Мы перезвоним в течение 15 минут. Данные защищены Законом РК № 94-V.
            </p>
            <div className="mt-6">
              <LeadForm variant="consultation" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
