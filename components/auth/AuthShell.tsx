import { Badge } from "@/components/ui/Badge";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 font-bold tracking-tight"
            aria-label="GOPHORA — inicio"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-flame text-ink-900">
              ◎
            </span>
            GOPHORA
          </a>
        </div>

        <div className="glass p-8">
          <div className="mb-6">
            <Badge live>En vivo</Badge>
            <h1 className="mt-4 text-2xl font-bold">{title}</h1>
            <p className="mt-2 text-sm text-mist">{subtitle}</p>
          </div>

          {children}
        </div>

        <p className="mt-6 text-center text-sm text-mist">{footer}</p>
      </div>
    </main>
  );
}
