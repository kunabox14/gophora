"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Resumen", icon: "▤" },
  { href: "/admin/proyectos", label: "Proyectos", icon: "▣" },
  { href: "/admin/entregas", label: "Entregas", icon: "✓" },
  { href: "/admin/usuarios", label: "Usuarios", icon: "◍" },
];

export function AdminSidebar() {
  const pathname = usePathname();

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
          <span className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase text-mist">
            Admin
          </span>
        </a>

        <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
          {items.map((i) => {
            const active =
              i.href === "/admin"
                ? pathname === "/admin"
                : pathname === i.href || pathname.startsWith(`${i.href}/`);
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
          href="/dashboard"
          className="mt-auto hidden pt-6 text-xs text-mist hover:text-mist-strong lg:block"
        >
          ← Ir al panel Explorer
        </a>
      </div>
    </aside>
  );
}
