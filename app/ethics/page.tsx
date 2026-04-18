import type { Metadata } from "next";
import { ShieldCheck, HandHeart, Scale, AlertTriangle } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Этический кодекс",
  description:
    "Принципы работы центра: никакого удержания против воли, прозрачное ценообразование, защита данных, процедура жалоб.",
};

const principles = [
  {
    icon: ShieldCheck,
    title: "Добровольность",
    body: "Не удерживаем пациента против его воли. Взрослый пациент может покинуть центр в любой момент — оформляем выписку, отдаём документы, остаёмся на связи для амбулаторного сопровождения.",
  },
  {
    icon: HandHeart,
    title: "Конфиденциальность",
    body: "Не передаём сведения о лечении работодателю, родственникам или третьим лицам без письменного согласия. Исключения — только установленные законом (суицидальный риск, вред другим, запросы правоохранительных органов).",
  },
  {
    icon: Scale,
    title: "Прозрачное ценообразование",
    body: "Стоимость программы — фиксированная, указана в договоре до заезда. Никаких «доплат по ходу». Скидки обсуждаются до оплаты и прописываются в договоре, не «на словах».",
  },
  {
    icon: AlertTriangle,
    title: "Никаких гарантий результата",
    body: "Зависимость — хроническое заболевание. Мы не обещаем «излечение», «100% результат» или «пожизненную ремиссию». Это противоречит доказательной медицине и Закону РК «О здоровье народа».",
  },
];

const refuse = [
  "Принимать пациента под принуждением третьих лиц — без его согласия",
  "Применять методики с недоказанной эффективностью («кодирование» и аналоги)",
  "Скрывать от пациента назначения и схему лечения",
  "Использовать в маркетинге фото реальных пациентов, даже с согласия",
  "Публиковать отзывы с полными именами без явного выбора публикации",
  "Обещать сроки восстановления конкретному человеку — только общие ориентиры",
];

export default function EthicsPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-3xl">
        <h1>Этический кодекс</h1>
        <p className="mt-6 text-lg text-[var(--color-ink-soft)]">
          Короткий документ, по которому команда договорилась работать.
          Опубликован не для галочки — пациенты и их близкие имеют право
          сверяться с ним и требовать его соблюдения.
        </p>

        <section className="mt-14">
          <h2>Принципы</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {principles.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-[var(--color-ink)]/10 p-6"
              >
                <Icon
                  size={22}
                  className="text-[var(--color-accent)]"
                  aria-hidden
                />
                <h3 className="mt-3">{title}</h3>
                <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2>Мы отказываемся</h2>
          <ul className="mt-6 flex flex-col gap-3 text-[var(--color-ink-soft)]">
            {refuse.map((r) => (
              <li key={r} className="flex gap-3">
                <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-danger)]" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2>Процедура жалобы</h2>
          <p className="mt-4 text-[var(--color-ink-soft)]">
            Если что-то пошло не так — мы хотим об этом знать. Жалобу можно
            подать анонимно. Если ситуация не разрешена на уровне клиники — у
            нас есть внешний омбудсмен (независимый специалист, не связанный с
            руководством).
          </p>
          <ol className="mt-6 flex flex-col gap-4 text-[var(--color-ink-soft)]">
            <li>
              <strong className="text-[var(--color-ink)]">1. Руководителю клиники — </strong>
              <a
                href={`mailto:director@${site.email.split("@")[1]}`}
                className="underline"
              >
                director@{site.email.split("@")[1]}
              </a>
              . Ответ — в течение 3 рабочих дней.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">2. Внешнему омбудсмену — </strong>
              <a
                href={`mailto:ombudsman@${site.email.split("@")[1]}`}
                className="underline"
              >
                ombudsman@{site.email.split("@")[1]}
              </a>
              . Если разбор на первом уровне вас не устроил.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">3. В уполномоченный орган — </strong>
              Комитет медицинского и фармацевтического контроля МЗ РК. Это ваше
              право, мы не воспринимаем как конфликт.
            </li>
          </ol>
        </section>

        <aside className="mt-16 rounded-2xl bg-[var(--color-bg-alt)] p-8 text-sm text-[var(--color-ink-soft)]">
          Документ пересматривается ежегодно. Последняя редакция — 01.01.2026.
          История изменений — по запросу.
        </aside>
      </div>
    </article>
  );
}
