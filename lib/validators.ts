import { z } from "zod";

export const phoneRegex = /^\+7 \(7\d{2}\) \d{3}-\d{2}-\d{2}$/;

export const leadSchema = z.object({
  name: z.string().max(100).optional().or(z.literal("")),
  phone: z.string().regex(phoneRegex, "Формат: +7 (7XX) XXX-XX-XX"),
  forWho: z.enum(["self", "close"]).optional(),
  message: z.string().max(2000).optional().or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Требуется согласие на обработку данных" }),
  }),
  website: z.string().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export function maskPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  const d = digits.startsWith("7") ? digits : "7" + digits;
  const p = d.slice(1);
  const parts = [
    "+7",
    p.length > 0 ? ` (${p.slice(0, 3)}` : "",
    p.length >= 3 ? ")" : "",
    p.length > 3 ? ` ${p.slice(3, 6)}` : "",
    p.length > 6 ? `-${p.slice(6, 8)}` : "",
    p.length > 8 ? `-${p.slice(8, 10)}` : "",
  ];
  return parts.join("");
}
