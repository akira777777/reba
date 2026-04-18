"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";
import { leadSchema, maskPhone, type LeadInput } from "@/lib/validators";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Variant = "anonymous" | "family" | "consultation" | "review";

const copy: Record<
  Variant,
  { submit: string; placeholder: string; successTitle: string; successText: string }
> = {
  anonymous: {
    submit: "Отправить анонимно",
    placeholder: "Коротко о ситуации (необязательно)",
    successTitle: "Спасибо.",
    successText:
      "Мы перезвоним в течение 15 минут. Если срочно — позвоните сами по линии 24/7.",
  },
  family: {
    submit: "Записаться на бесплатную консультацию",
    placeholder: "Расскажите о ситуации близкого (необязательно)",
    successTitle: "Спасибо.",
    successText:
      "Семейный консультант свяжется с вами в течение 15 минут.",
  },
  consultation: {
    submit: "Отправить заявку",
    placeholder: "Что вас беспокоит? (необязательно)",
    successTitle: "Заявка принята.",
    successText: "Мы перезвоним в течение 15 минут.",
  },
  review: {
    submit: "Отправить отзыв",
    placeholder: "Ваш отзыв (мы не правим смысл, только орфографию)",
    successTitle: "Спасибо за отзыв.",
    successText: "Отзыв пройдёт модерацию 2–3 дня и появится на сайте.",
  },
};

export function LeadForm({
  variant = "anonymous",
}: {
  variant?: Variant;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { forWho: "close", website: "" },
  });
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const phone = watch("phone") ?? "";

  const onSubmit = async (data: LeadInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, variant }),
      });
      if (!res.ok) throw new Error("Server error");
      setSuccess(true);
    } catch {
      setServerError(
        "Не удалось отправить заявку. Позвоните по линии 24/7 или попробуйте ещё раз.",
      );
    }
  };

  if (success) {
    return (
      <div
        role="status"
        className="rounded-2xl bg-[var(--color-accent-soft)]/20 p-8 text-center"
      >
        <Check
          size={32}
          className="mx-auto mb-4 text-[var(--color-accent)]"
          aria-hidden
        />
        <p className="font-serif text-2xl">{copy[variant].successTitle}</p>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          {copy[variant].successText}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px]"
        {...register("website")}
      />

      <Field label="Имя (можно «Аноним»)" error={errors.name?.message}>
        <input
          type="text"
          {...register("name")}
          placeholder="Имя или оставьте пустым"
          className={inputCls}
        />
      </Field>

      <Field label="Телефон" error={errors.phone?.message} required>
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setValue("phone", maskPhone(e.target.value))}
          placeholder="+7 (7XX) XXX-XX-XX"
          className={inputCls}
          aria-invalid={!!errors.phone}
        />
      </Field>

      {variant !== "review" && (
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium">Для кого обращаетесь?</legend>
          <div className="flex gap-4 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="close"
                {...register("forWho")}
                className="accent-[var(--color-accent)]"
              />
              Для близкого
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="self"
                {...register("forWho")}
                className="accent-[var(--color-accent)]"
              />
              Для себя
            </label>
          </div>
        </fieldset>
      )}

      <Field label="Сообщение" error={errors.message?.message}>
        <textarea
          rows={3}
          {...register("message")}
          placeholder={copy[variant].placeholder}
          className={cn(inputCls, "resize-y")}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)]">
        <input
          type="checkbox"
          {...register("consent")}
          className="mt-1 accent-[var(--color-accent)]"
        />
        <span>
          Соглашаюсь на обработку персональных данных по{" "}
          <Link href="/privacy" className="underline">
            Политике конфиденциальности
          </Link>
          . Закон РК № 94-V.
        </span>
      </label>
      {errors.consent && (
        <p className="text-sm text-[var(--color-danger)]">
          {errors.consent.message}
        </p>
      )}

      {serverError && (
        <p
          role="alert"
          className="rounded-lg bg-[var(--color-danger)]/10 px-3 py-2 text-sm text-[var(--color-danger)]"
        >
          {serverError}
        </p>
      )}

      <Button variant="primary" size="lg" className="mt-2 w-full">
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Отправка…
          </>
        ) : (
          copy[variant].submit
        )}
      </Button>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-[var(--color-ink)]/15 bg-[var(--color-surface)] px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-ink-soft)]/60 focus:border-[var(--color-accent)] focus:outline-none";

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span>
        {label}
        {required && <span aria-hidden> *</span>}
      </span>
      {children}
      {error && (
        <span className="text-xs text-[var(--color-danger)]">{error}</span>
      )}
    </label>
  );
}
