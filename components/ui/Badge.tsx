import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "verified" | "gold";
  className?: string;
}) {
  const tones = {
    default: "bg-[var(--color-bg-alt)] text-[var(--color-ink-soft)]",
    verified: "bg-[var(--color-accent-soft)]/25 text-[var(--color-accent)]",
    gold: "bg-[var(--color-gold)]/15 text-[var(--color-gold)]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
