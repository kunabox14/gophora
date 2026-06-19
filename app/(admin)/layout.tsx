import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AppTopbar } from "@/components/app/AppTopbar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await getAdminContext();

  // Con Supabase configurado, el admin es estricto:
  // sin sesión -> login; con sesión pero sin rol admin -> fuera.
  if (ctx.configured) {
    if (!ctx.user) redirect("/login");
    if (!ctx.isAdmin) redirect("/dashboard");
  }

  return (
    <div className="lg:flex">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AppTopbar
          displayName={ctx.demo ? "Admin demo" : ctx.displayName}
          demo={ctx.demo}
        />
        <div className="px-5 py-8 sm:px-8 lg:py-10">{children}</div>
      </div>
    </div>
  );
}
