"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

const supabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function Navbar() {
  const [open, setOpen] = useState(false);
  // null = aún sin determinar; los visitantes anónimos nunca ven Panel/Cerrar sesión.
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured) return;
    const supabase = createClient();
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) setAuthed(!!data.user);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setAuthed(!!session?.user);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink-900/70 backdrop-blur-md">
      <nav className="container-px flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2 font-bold tracking-tight"
          aria-label="GOPHORA — inicio"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-flame text-ink-900">
            ◎
          </span>
          GOPHORA
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {site.nav.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                className="text-sm text-mist transition-colors hover:text-mist-strong"
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {authed ? (
            <>
              <Button variant="ghost" as="a" href="/dashboard">
                Panel
              </Button>
              <form action="/auth/signout" method="post">
                <Button type="submit" variant="secondary">
                  Cerrar sesión
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button variant="ghost" as="a" href="/login">
                Entrar
              </Button>
              <Button as="a" href="/signup">
                Empezar gratis
              </Button>
            </>
          )}
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-mist-strong transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame/60 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line md:hidden">
          <div className="container-px flex flex-col gap-3 py-4">
            {site.nav.map((i) => (
              <a
                key={i.href}
                href={i.href}
                className="py-1 text-mist transition-colors hover:text-mist-strong"
                onClick={() => setOpen(false)}
              >
                {i.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              {authed ? (
                <>
                  <Button variant="secondary" as="a" href="/dashboard">
                    Panel
                  </Button>
                  <form action="/auth/signout" method="post">
                    <Button type="submit" className="w-full">
                      Cerrar sesión
                    </Button>
                  </form>
                </>
              ) : (
                <>
                  <Button variant="secondary" as="a" href="/login">
                    Entrar
                  </Button>
                  <Button as="a" href="/signup">
                    Empezar gratis
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
