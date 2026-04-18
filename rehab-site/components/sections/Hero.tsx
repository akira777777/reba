import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Phone, ArrowRight, ShieldCheck, BadgeCheck } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
          alt="Тянь-шаньская ель в утреннем тумане"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(31,42,32,0.35) 0%, rgba(31,42,32,0.85) 100%)",
          }}
        />
      </div>

      <div className="container-x py-28 text-[var(--color-bg)] lg:py-40">
        <h1 className="max-w-3xl font-serif">
          Тишина гор.
          <br />
          Место, где начинается возвращение.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-bg)]/85">
          Частный реабилитационный центр в {" "}
          40 минутах от Алматы. Помощь при алкогольной и наркотической
          зависимости. Анонимно. С уважением. С командой, которая делает это{" "}
          {site.yearsExperience} лет.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            href={`tel:${site.phoneEmergencyTel}`}
            variant="primary"
            size="lg"
          >
            <Phone size={18} aria-hidden /> Позвонить сейчас
          </Button>
          <Button href="#contact-form" variant="outline" size="lg" className="border-[var(--color-bg)]/40 text-[var(--color-bg)] hover:bg-[var(--color-bg)] hover:text-[var(--color-ink)]">
            Оставить заявку анонимно <ArrowRight size={18} aria-hidden />
          </Button>
        </div>

        <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--color-bg)]/75">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} aria-hidden /> Работаем 24/7
          </span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck size={14} aria-hidden /> Лицензия Минздрава РК {site.licenseNumber}
          </span>
          <span aria-hidden>·</span>
          <span>Конфиденциальность гарантирована законом</span>
        </p>
      </div>
    </section>
  );
}
