"use client";

import { useState } from "react";
import { HeartHandshake, User, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { LeadForm } from "@/components/forms/LeadForm";

export function DoubleEntry() {
  const [open, setOpen] = useState<null | "family" | "anonymous">(null);

  return (
    <section className="section-y">
      <div className="container-x grid gap-6 md:grid-cols-2">
        <EntryCard
          icon={HeartHandshake}
          title="Помощь близкому человеку"
          body="Родственник в панике обычно не знает с чего начать. У нас есть семейный консультант. Первая беседа — бесплатна и ни к чему не обязывает."
          cta="Бесплатная консультация"
          onClick={() => setOpen("family")}
        />
        <EntryCard
          icon={User}
          title="Помощь себе"
          body="Анонимно, без давления и моральных оценок. Первый звонок или сообщение ни к чему не обязывает. Вы вправе остановиться на любом шаге."
          cta="Написать анонимно"
          onClick={() => setOpen("anonymous")}
        />
      </div>

      <Dialog
        open={open === "family"}
        onClose={() => setOpen(null)}
        title="Бесплатная консультация для родственников"
      >
        <LeadForm variant="family" />
      </Dialog>
      <Dialog
        open={open === "anonymous"}
        onClose={() => setOpen(null)}
        title="Анонимная заявка"
      >
        <LeadForm variant="anonymous" />
      </Dialog>
    </section>
  );
}

function EntryCard({
  icon: Icon,
  title,
  body,
  cta,
  onClick,
}: {
  icon: typeof HeartHandshake;
  title: string;
  body: string;
  cta: string;
  onClick: () => void;
}) {
  return (
    <Card className="flex flex-col p-8">
      <Icon size={32} className="text-[var(--color-accent)]" aria-hidden />
      <h2 className="mt-6 font-serif text-3xl">{title}</h2>
      <p className="mt-4 text-[var(--color-ink-soft)]">{body}</p>
      <div className="mt-auto pt-8">
        <Button variant="primary" onClick={onClick}>
          {cta} <ArrowRight size={16} aria-hidden />
        </Button>
      </div>
    </Card>
  );
}
