"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, TreePine } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-[var(--color-ink)]/10 bg-[var(--color-bg)]/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl">
          <TreePine size={22} className="text-[var(--color-accent)]" />
          <span>{site.name}</span>
        </Link>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-6 text-sm lg:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href="/contacts#form"
            variant="outline"
            className="hidden sm:inline-flex"
          >
            Связаться
          </Button>
          <button
            type="button"
            className="rounded-full p-2 hover:bg-[var(--color-bg-alt)] lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Открыть меню"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[var(--color-ink)]/50 lg:hidden"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="ml-auto h-full w-80 max-w-[85vw] bg-[var(--color-bg)] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="font-serif text-lg">{site.name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Закрыть меню"
                className="rounded-full p-1.5 hover:bg-[var(--color-bg-alt)]"
              >
                <X size={20} />
              </button>
            </div>
            <nav aria-label="Мобильная навигация" className="flex flex-col gap-4">
              {nav.map((item) => (
                <div key={item.href} className="flex flex-col gap-2">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-lg"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 flex flex-col gap-2 border-l border-[var(--color-ink)]/10 pl-4 text-sm text-[var(--color-ink-soft)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button
                href="/contacts#form"
                variant="primary"
                className="mt-4 w-full"
              >
                Связаться
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
