import { Button } from "@/components/ui/Button";

export function AppTopbar({
  displayName,
  demo,
}: {
  displayName: string;
  demo: boolean;
}) {
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink-900/70 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-flame/15 font-mono text-sm text-flame">
            {initial}
          </span>
          <div className="leading-tight">
            <p className="text-sm font-medium text-mist-strong">{displayName}</p>
            <p className="font-mono text-[11px] text-mist">
              {demo ? "Sesión demo" : "Sesión activa"}
            </p>
          </div>
        </div>

        <form action="/auth/signout" method="post">
          <Button type="submit" variant="secondary" size="md">
            Cerrar sesión
          </Button>
        </form>
      </div>
    </header>
  );
}
