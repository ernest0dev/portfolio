"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Inicio", href: "/" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();

  return (
    <header className="relative border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-container items-center justify-between gap-4 px-5 md:px-6">
        <Link
          href="/"
          className="text-label font-semibold text-text hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm"
          aria-label="ernestodev — Inicio"
        >
          ernestodev
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-text hover:bg-slate/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-surface md:hidden"
        >
          <span className="sr-only">Menú de navegación</span>
          {open ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>

        <nav
          id={menuId}
          aria-label="Navegación principal"
          className={cn(
            "absolute inset-x-0 top-full z-50 flex flex-col gap-2 border-b border-border bg-surface px-5 pb-4 md:static md:z-auto md:flex-row md:items-center md:gap-6 md:border-0 md:pb-0",
            open ? "flex" : "hidden",
            "md:flex"
          )}
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "text-body text-text hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint rounded-sm",
                  active && "text-mint font-medium"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
