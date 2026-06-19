"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const baseItems = [
  { href: "/dashboard", label: "Explorer", icon: "◎" },
  { href: "/empresa", label: "Empresa", icon: "▣" },
  { href: "/academia", label: "Academia IA", icon: "✦" },
];

export function AppSidebar({ showAdmin = false }: { showAdmin?: boolean }) {
  const pathname = usePathname();
  const items = showAdmin
    ? [...baseItems, { href: "/admin", label: "Admin", icon: "▤" }]
    : baseItems;

  return (
    <aside className="border-line lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:border-r">
      <div className="flex h-full flex-col p-4 lg:p-5">
        <a
          href="/"
          className="mb-6 hidden items-center gap-2 font-bold tracking-tight lg:flex"
          aria-label="GOPHORA — inicio"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-flame text-ink-900">
            ◎
          </span>
          GOPHORA
        </a>

        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
          {items.map((i) => {
            const active =
              pathname === i.href || pathname.startsWith(`${i.href}/`);
            return (
              <a
                key={i.href}
                href={i.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-flame/10 text-mist-strong"
                    : "text-mist hover:bg-white/5 hover:text-mist-strong"
                )}
              >
                <span
                  className={cn("text-base", active ? "text-flame" : "text-mist")}
                  aria-hidden
                >
                  {i.icon}
                </span>
                {i.label}
              </a>
            );
          })}
        </nav>

        <a
          href="/"
          className="mt-auto hidden pt-6 text-xs text-mist hover:text-mist-strong lg:block"
        >
          ← Volver al inicio
        </a>
      </div>
    </aside>
  );
}
