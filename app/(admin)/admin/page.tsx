import type { Metadata } from "next";
import { getAdminContext } from "@/lib/auth";
import { getAdminOverview } from "@/services/admin";
import { PageHeader } from "@/components/app/PageHeader";
import { StatGrid } from "@/components/app/StatCard";
import { DemoBanner } from "@/components/app/DemoBanner";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Admin · Resumen",
  robots: { index: false, follow: false },
};

export default async function AdminHomePage() {
  const ctx = await getAdminContext();
  const overview = await getAdminOverview();

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Administración"
        title="Resumen de la plataforma"
        subtitle="Salud del marketplace: usuarios, proyectos, entregas e ingresos."
        action={
          <Button as="a" href="/admin/entregas">
            Revisar entregas
          </Button>
        }
      />

      <StatGrid stats={overview.stats} />

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Entregas por aprobar</h2>
          <a href="/admin/entregas" className="text-sm text-mist hover:text-mist-strong">
            Ver todas
          </a>
        </div>
        <div className="glass divide-y divide-line">
          {overview.pending.length === 0 && (
            <p className="p-5 text-sm text-mist">No hay entregas pendientes.</p>
          )}
          {overview.pending.map((d) => (
            <div
              key={d.id}
              className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-mist-strong">{d.mission}</p>
                <p className="truncate text-sm text-mist">
                  {d.user} · {d.project}
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-flame">
                En revisión
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-5 sm:grid-cols-3">
        <a href="/admin/proyectos" className="glass p-6 transition-colors hover:border-white/15">
          <p className="text-lg font-semibold">Proyectos</p>
          <p className="mt-1 text-sm text-mist">Gestiona y cambia el estado.</p>
        </a>
        <a href="/admin/entregas" className="glass p-6 transition-colors hover:border-white/15">
          <p className="text-lg font-semibold">Entregas</p>
          <p className="mt-1 text-sm text-mist">Aprueba o rechaza el trabajo.</p>
        </a>
        <a href="/admin/usuarios" className="glass p-6 transition-colors hover:border-white/15">
          <p className="text-lg font-semibold">Usuarios</p>
          <p className="mt-1 text-sm text-mist">Roles y miembros de la comunidad.</p>
        </a>
      </section>
    </>
  );
}
