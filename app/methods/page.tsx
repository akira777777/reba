import type { Metadata } from "next";
import {
  Brain,
  MessageCircle,
  Users,
  Palette,
  Activity,
  Home as HomeIcon,
  ExternalLink,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Методика и доказательная база",
  description:
    "КПТ, мотивационное интервью, 12 шагов, арт- и трудотерапия, EMDR, семейная системная терапия. С источниками и клиническими руководствами.",
};

const methods = [
  {
    icon: Brain,
    title: "Когнитивно-поведенческая терапия (КПТ)",
    body: "Работа с автоматическими мыслями, триггерами и поведенческими паттернами. Пациент получает «инструменты», которые работают и после выписки — их не нужно ждать от терапевта.",
    evidence:
      "NIDA Principles of Drug Addiction Treatment: Third Edition (2018), раздел Behavioral Therapies.",
  },
  {
    icon: MessageCircle,
    title: "Мотивационное интервью (MI)",
    body: "Метод Миллера и Роллника. Не убеждаем, а помогаем человеку услышать собственные аргументы за изменение. Хорошо работает, когда человек сомневается, нужно ли ему лечение вообще.",
    evidence:
      "Miller W.R., Rollnick S. Motivational Interviewing: Helping People Change, 3rd edition (Guilford Press, 2013).",
  },
  {
    icon: Users,
    title: "12 шагов / светский аналог",
    body: "По выбору. Для тех, кому близка модель сообщества — АА/АН. Для тех, кому не близка — SMART Recovery (когнитивно-поведенческий аналог). Не настаиваем на одном.",
    evidence:
      "Kelly J.F. et al. Alcoholics Anonymous and Other 12-Step Programs for Alcohol Use Disorder (Cochrane Review, 2020).",
  },
  {
    icon: Palette,
    title: "Арт- и трудотерапия",
    body: "Проживание состояний через действие. Не заменяет разговорную терапию, но снимает напряжение и даёт материал для следующей сессии.",
    evidence:
      "Aletraris L. et al. The Use of Art and Music Therapy in Substance Abuse Treatment. Journal of Addictions Nursing (2015).",
  },
  {
    icon: Activity,
    title: "EMDR при травме",
    body: "Десенсибилизация и переработка движением глаз. Применяется, если зависимость развилась как способ справиться с непрожитой травмой. Не базовый метод — подключаем по показаниям после стабилизации.",
    evidence:
      "WHO Guidelines for the management of conditions specifically related to stress (2013).",
  },
  {
    icon: HomeIcon,
    title: "Семейная системная терапия",
    body: "Работа не только с пациентом, но с системой отношений. Созависимость — отдельная мишень работы, без этого риск срыва выше.",
    evidence:
      "O'Farrell T.J., Fals-Stewart W. Behavioral Couples Therapy for Alcoholism and Drug Abuse. Journal of Substance Abuse Treatment (2000).",
  },
];

const protocols = [
  {
    title: "Клинические протоколы РК",
    body: "Протокол диагностики и лечения «Психические и поведенческие расстройства вследствие употребления ПАВ» — Министерство здравоохранения РК.",
    url: "https://www.rcrz.kz/",
  },
  {
    title: "NIDA (США)",
    body: "Principles of Effective Treatment — базовый документ, определяющий стандарты доказательной работы в наркологии.",
    url: "https://nida.nih.gov/",
  },
  {
    title: "ВОЗ / WHO",
    body: "The ICD-11 Classification of Mental, Behavioural and Neurodevelopmental Disorders — раздел F10–F19.",
    url: "https://www.who.int/",
  },
];

export default function MethodsPage() {
  return (
    <article className="section-y">
      <div className="container-x max-w-4xl">
        <h1>Методика</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-ink-soft)]">
          Мы работаем доказательными методами. Это означает: за каждой техникой
          стоит публикация, клиническое руководство или протокол — а не «опыт
          нашей клиники». Опыт тоже важен, но сам по себе он не доказательство.
        </p>

        <section className="mt-14">
          <h2>Методы, которые мы применяем</h2>
          <ul className="mt-8 flex flex-col gap-6">
            {methods.map(({ icon: Icon, title, body, evidence }) => (
              <li
                key={title}
                className="rounded-2xl border border-[var(--color-ink)]/10 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <Icon
                    size={22}
                    className="shrink-0 text-[var(--color-accent)]"
                    aria-hidden
                  />
                  <h3 className="!mt-0">{title}</h3>
                </div>
                <p className="mt-3 text-[var(--color-ink-soft)]">{body}</p>
                <p className="mt-3 flex items-start gap-2 text-xs text-[var(--color-ink-soft)]">
                  <BookOpen
                    size={14}
                    className="mt-0.5 shrink-0"
                    aria-hidden
                  />
                  {evidence}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2>Чего мы не делаем</h2>
          <ul className="mt-6 flex flex-col gap-3 text-[var(--color-ink-soft)]">
            <li>
              <strong className="text-[var(--color-ink)]">Кодирование.</strong>{" "}
              Нет убедительных данных о долгосрочной эффективности. Часто даёт
              эффект «запрета», после которого срыв сильнее.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Скрытые медикаменты.</strong>{" "}
              Все назначения обсуждаются с пациентом, вопросов о «тайных
              инъекциях» не бывает.
            </li>
            <li>
              <strong className="text-[var(--color-ink)]">Шоковые/силовые «интервенции».</strong>{" "}
              Разрушают контакт. Работаем через мотивационное интервью.
            </li>
          </ul>
        </section>

        <section className="mt-16">
          <h2>Источники и протоколы</h2>
          <ul className="mt-6 flex flex-col gap-4">
            {protocols.map((p) => (
              <li
                key={p.title}
                className="rounded-2xl bg-[var(--color-bg-alt)]/60 p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="!mt-0">{p.title}</h3>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-[var(--color-accent)] underline underline-offset-4"
                  >
                    Источник <ExternalLink size={12} />
                  </a>
                </div>
                <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                  {p.body}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
