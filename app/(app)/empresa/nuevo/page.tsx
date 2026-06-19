import type { Metadata } from "next";
import { getSessionContext } from "@/lib/auth";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoBanner } from "@/components/app/DemoBanner";
import { NewProjectForm } from "@/components/app/NewProjectForm";

export const metadata: Metadata = {
  title: "Publicar proyecto",
  robots: { index: false, follow: false },
};

export default async function NuevoProyectoPage() {
  const ctx = await getSessionContext();

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Empresa"
        title="Publicar un proyecto"
        subtitle="Define el trabajo y publícalo para que la comunidad lo ejecute con IA."
      />

      <div className="max-w-2xl">
        <div className="glass p-6 sm:p-8">
          <NewProjectForm />
        </div>
        <a
          href="/empresa"
          className="mt-4 inline-block text-sm text-mist hover:text-mist-strong"
        >
          ← Volver a tus proyectos
        </a>
      </div>
    </>
  );
}
