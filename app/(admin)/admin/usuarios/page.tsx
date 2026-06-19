import type { Metadata } from "next";
import { getAdminContext } from "@/lib/auth";
import { getAdminUsers } from "@/services/admin";
import { setUserRole } from "@/app/(admin)/admin/actions";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoBanner } from "@/components/app/DemoBanner";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin · Usuarios",
  robots: { index: false, follow: false },
};

const roleStyle: Record<string, string> = {
  admin: "text-flame",
  pro: "text-live",
  explorer: "text-mist",
};

export default async function AdminUsersPage() {
  const ctx = await getAdminContext();
  const users = await getAdminUsers();

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Administración"
        title="Usuarios"
        subtitle="Miembros de la comunidad y sus roles."
      />

      <div className="glass overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-mist">
            <tr>
              <th className="px-5 py-3 font-medium">Usuario</th>
              <th className="px-5 py-3 font-medium">Rol</th>
              <th className="hidden px-5 py-3 font-medium sm:table-cell">Alta</th>
              <th className="px-5 py-3 font-medium text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => {
              const promote = u.role !== "admin";
              return (
                <tr key={u.id}>
                  <td className="px-5 py-4 font-medium text-mist-strong">{u.name}</td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        "font-mono text-xs uppercase tracking-wider",
                        roleStyle[u.role] ?? "text-mist"
                      )}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="hidden px-5 py-4 font-mono text-mist sm:table-cell">
                    {u.joined}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <form action={setUserRole} className="inline">
                      <input type="hidden" name="id" value={u.id} />
                      <input
                        type="hidden"
                        name="role"
                        value={promote ? "admin" : "explorer"}
                      />
                      <Button type="submit" variant="secondary" size="md">
                        {promote ? "Hacer admin" : "Quitar admin"}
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
