import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Детоксикация",
  description:
    "Медицинский детокс при алкогольной и наркотической зависимости. Стационарно, под наблюдением врача-нарколога. 5–10 дней.",
};

const includes = [
  "Очный осмотр врача-нарколога, анализы, ЭКГ",
  "Инфузионная терапия по показаниям",
  "Круглосуточное наблюдение медсестры",
  "Коррекция сна, тревоги, соматических симптомов",
  "Первичная консультация психотерапевта к концу курса",
];

const notIncludes = [
  "«Кодирование» — мы не практикуем методы с недоказанной эффективностью",
  "Принудительное удержание — выписка по первому требованию пациента",
  "Психотерапия как основной компонент — это следующая программа",
];

export default function DetoxPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">
          Программа
        </span>
        <h1 className="mt-2">Детоксикация</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          5–10 дней. Стационарно. Цель — безопасно снять абстинентный синдром и
          подготовить пациента к следующему этапу. Детокс — это не лечение
          зависимости. Это условие, при котором лечение становится возможным.
        </p>

        <section className="mt-14">
          <h2>Что входит</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {includes.map((i) => (
              <li key={i} className="flex gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden
                />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2>Чего не делаем</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {notIncludes.map((i) => (
              <li key={i} className="flex gap-3">
                <XCircle
                  size={20}
                  className="mt-0.5 shrink-0 text-[var(--color-danger)]"
                  aria-hidden
                />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2>Сколько стоит</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            От 18 000 ₸ в сутки, конечная сумма зависит от объёма инфузий и
            сопутствующей терапии. Точная стоимость озвучивается после очного
            осмотра — без «доплат по ходу».{" "}
            <Link href="/prices" className="underline">
              Полный прайс
            </Link>
            .
          </p>
        </section>

        <section className="mt-14">
          <h2>Когда ехать в стационар, а когда — вызывать скорую</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Если есть судороги, галлюцинации, нарушение сознания, боль в груди,
            резкое падение давления — звоните <strong>103</strong>. Это не
            гордыня и не «неудача» — это правильный порядок действий. После
            стабилизации мы подключимся.
          </p>
        </section>

        <div className="mt-14 rounded-2xl bg-[var(--color-accent)] p-8 text-[var(--color-bg)]">
          <h3 className="!mt-0 text-[var(--color-bg)]">Нужно сейчас?</h3>
          <p className="mt-3 text-[var(--color-bg)]/85">
            Линия 24/7. Врач-нарколог оценит ситуацию по телефону и подскажет,
            нужно ли заезжать сегодня или можно подождать.
          </p>
          <Button
            href={`tel:${site.phoneEmergencyTel}`}
            variant="outline"
            className="mt-6 border-[var(--color-bg)] text-[var(--color-bg)] hover:bg-[var(--color-bg)] hover:text-[var(--color-ink)]"
          >
            <Phone size={18} aria-hidden /> {site.phoneEmergency}
          </Button>
        </div>
      </div>
    </article>
  );
}
