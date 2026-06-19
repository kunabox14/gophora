import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/auth";
import { AppSidebar } from "@/components/app/AppSidebar";
import { AppTopbar } from "@/components/app/AppTopbar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await getAdminContext();

  // Con Supabase configurado, el área es privada: sin sesión -> login.
  if (ctx.configured && !ctx.user) {
    redirect("/login");
  }

  // En modo demo mostramos el acceso admin para poder explorarlo.
  const showAdmin = ctx.isAdmin || ctx.demo;

  return (
    <div className="lg:flex">
      <AppSidebar showAdmin={showAdmin} />
      <div className="min-w-0 flex-1">
        <AppTopbar displayName={ctx.displayName} demo={ctx.demo} />
        <div className="px-5 py-8 sm:px-8 lg:py-10">{children}</div>
      </div>
    </div>
  );
}
