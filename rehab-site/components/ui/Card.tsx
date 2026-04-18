import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-[var(--color-surface)] p-6 shadow-[0_1px_2px_rgba(31,42,32,0.04),0_8px_24px_rgba(31,42,32,0.05)]",
        className,
      )}
      {...props}
    />
  );
}
