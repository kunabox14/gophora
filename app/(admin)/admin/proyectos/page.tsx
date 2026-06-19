import type { Metadata } from "next";
import { getAdminContext } from "@/lib/auth";
import { getAdminProjects } from "@/services/admin";
import { setProjectStatus } from "@/app/(admin)/admin/actions";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoBanner } from "@/components/app/DemoBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Admin · Proyectos",
  robots: { index: false, follow: false },
};

export default async function AdminProjectsPage() {
  const ctx = await getAdminContext();
  const projects = await getAdminProjects();

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Administración"
        title="Proyectos"
        subtitle="Todos los proyectos de la plataforma. Cambia el estado de cada uno."
      />

      <div className="glass overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-mist">
            <tr>
              <th className="px-5 py-3 font-medium">Proyecto</th>
              <th className="hidden px-5 py-3 font-medium sm:table-cell">Categoría</th>
              <th className="px-5 py-3 font-medium">Estado</th>
              <th className="px-5 py-3 font-medium text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {projects.map((p) => {
              const next = p.status === "live" ? "delivered" : "live";
              return (
                <tr key={p.id}>
                  <td className="px-5 py-4 font-medium text-mist-strong">{p.title}</td>
                  <td className="hidden px-5 py-4 text-mist sm:table-cell">
                    {p.category}
                  </td>
                  <td className="px-5 py-4">
                    <Badge live={p.status === "live"}>
                      {p.status === "live" ? "En ejecución" : "Entregado"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <form action={setProjectStatus} className="inline">
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="status" value={next} />
                      <Button type="submit" variant="secondary" size="md">
                        {next === "delivered" ? "Marcar entregado" : "Reabrir"}
                      </Button>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
