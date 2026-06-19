import type { Metadata } from "next";
import { getSessionContext } from "@/lib/auth";
import { getExplorerData, missionStatusLabel, type Mission } from "@/services/dashboard";
import { getProjects } from "@/services/projects";
import { PageHeader } from "@/components/app/PageHeader";
import { StatGrid } from "@/components/app/StatCard";
import { DemoBanner } from "@/components/app/DemoBanner";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Panel Explorer",
  robots: { index: false, follow: false },
};

const statusStyle: Record<Mission["status"], string> = {
  joined: "text-flame",
  submitted: "text-mist-strong",
  approved: "text-live",
  rejected: "text-flame-400",
};

export default async function DashboardPage() {
  const ctx = await getSessionContext();
  const [data, projects] = await Promise.all([
    getExplorerData(ctx.user?.id),
    getProjects(),
  ]);

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Explorer"
        title={`Hola, ${ctx.displayName}`}
        subtitle="Tu centro de ejecución: misiones activas, entregas y proyectos disponibles."
        action={
          <Button as="a" href="/academia">
            Ir a la Academia
          </Button>
        }
      />

      <StatGrid stats={data.stats} />

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Tus misiones</h2>
        <div className="glass divide-y divide-line">
          {data.missions.map((m) => (
            <div
              key={m.id}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-mist-strong">{m.title}</p>
                <p className="truncate text-sm text-mist">{m.project}</p>
              </div>
              <div className="flex items-center gap-5">
                <span className="font-mono text-sm text-flame">{m.reward_label}</span>
                <span
                  className={cn(
                    "font-mono text-xs uppercase tracking-wider",
                    statusStyle[m.status]
                  )}
                >
                  {missionStatusLabel(m.status)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Proyectos disponibles</h2>
          <a href="/#proyectos" className="text-sm text-mist hover:text-mist-strong">
            Ver todos
          </a>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <Card key={p.id}>
              <div className="mb-3 flex items-center justify-between">
                <Badge live={p.status === "live"}>
                  {p.status === "live" ? "En ejecución" : "Entregado"}
                </Badge>
                <span className="font-mono text-xs text-mist">{p.category}</span>
              </div>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-mist">{p.summary}</p>
              <Button size="md" className="mt-5 w-full">
                Participar
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
