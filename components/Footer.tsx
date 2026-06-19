import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-px py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div>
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
            <p className="mt-4 max-w-xs text-sm text-mist">{site.footer.tagline}</p>
          </div>

          {site.footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-mono text-xs uppercase tracking-wider text-mist">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-mist transition-colors hover:text-mist-strong"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-mist sm:flex-row">
          <p>© {year} GOPHORA. Todos los derechos reservados.</p>
          <p className="font-mono text-xs">Hecho con ejecución real ◎</p>
        </div>
      </div>
    </footer>
  );
}
