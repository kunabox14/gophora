import type { Metadata } from "next";
import { getAdminContext } from "@/lib/auth";
import { getPendingDeliveries } from "@/services/admin";
import { decideDelivery } from "@/app/(admin)/admin/actions";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoBanner } from "@/components/app/DemoBanner";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Admin · Entregas",
  robots: { index: false, follow: false },
};

export default async function AdminDeliveriesPage() {
  const ctx = await getAdminContext();
  const deliveries = await getPendingDeliveries();

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Administración"
        title="Entregas por aprobar"
        subtitle="Revisa el trabajo entregado y aprueba o rechaza para liberar el pago."
      />

      <div className="glass divide-y divide-line">
        {deliveries.length === 0 && (
          <p className="p-6 text-sm text-mist">No hay entregas pendientes. 🎉</p>
        )}
        {deliveries.map((d) => (
          <div
            key={d.id}
            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="truncate font-medium text-mist-strong">{d.mission}</p>
              <p className="truncate text-sm text-mist">
                {d.user} · {d.project}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <form action={decideDelivery} className="inline">
                <input type="hidden" name="id" value={d.id} />
                <input type="hidden" name="decision" value="rejected" />
                <Button type="submit" variant="secondary" size="md">
                  Rechazar
                </Button>
              </form>
              <form action={decideDelivery} className="inline">
                <input type="hidden" name="id" value={d.id} />
                <input type="hidden" name="decision" value="approved" />
                <Button type="submit" size="md">
                  Aprobar y pagar
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
