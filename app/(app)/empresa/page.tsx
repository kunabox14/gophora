import type { Metadata } from "next";
import { getSessionContext } from "@/lib/auth";
import { getCompanyData } from "@/services/company";
import { PageHeader } from "@/components/app/PageHeader";
import { StatGrid } from "@/components/app/StatCard";
import { DemoBanner } from "@/components/app/DemoBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Panel Empresa",
  robots: { index: false, follow: false },
};

export default async function EmpresaPage() {
  const ctx = await getSessionContext();
  const data = await getCompanyData(ctx.user?.id);

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Empresa"
        title="Tus proyectos"
        subtitle="Publica trabajo real, recibe postulantes y aprueba entregas."
        action={
          <Button as="a" href="/empresa/nuevo">
            Publicar proyecto
          </Button>
        }
      />

      <StatGrid stats={data.stats} />

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Proyectos publicados</h2>

        {/* Tabla en desktop */}
        <div className="glass hidden overflow-hidden md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-mist">
              <tr>
                <th className="px-5 py-3 font-medium">Proyecto</th>
                <th className="px-5 py-3 font-medium">Categoría</th>
                <th className="px-5 py-3 font-medium">Estado</th>
                <th className="px-5 py-3 font-medium">Postulantes</th>
                <th className="px-5 py-3 font-medium">Plazo</th>
                <th className="px-5 py-3 font-medium text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.projects.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-4 font-medium text-mist-strong">{p.title}</td>
                  <td className="px-5 py-4 text-mist">{p.category}</td>
                  <td className="px-5 py-4">
                    <Badge live={p.status === "live"}>
                      {p.status === "live" ? "En ejecución" : "Entregado"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 font-mono text-mist-strong">{p.applicants}</td>
                  <td className="px-5 py-4 font-mono text-flame">{p.deadline_label}</td>
                  <td className="px-5 py-4 text-right">
                    <Button variant="secondary" size="md">
                      Ver
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tarjetas en móvil */}
        <div className="grid gap-4 md:hidden">
          {data.projects.map((p) => (
            <div key={p.id} className="glass p-5">
              <div className="mb-3 flex items-center justify-between">
                <Badge live={p.status === "live"}>
                  {p.status === "live" ? "En ejecución" : "Entregado"}
                </Badge>
                <span className="font-mono text-xs text-mist">{p.category}</span>
              </div>
              <p className="font-medium text-mist-strong">{p.title}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-mist">{p.applicants} postulantes</span>
                <span className="font-mono text-flame">{p.deadline_label}</span>
              </div>
              <Button variant="secondary" size="md" className="mt-4 w-full">
                Ver detalle
              </Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
