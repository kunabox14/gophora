import type { Metadata } from "next";
import { getSessionContext } from "@/lib/auth";
import { getCourses } from "@/services/academy";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoBanner } from "@/components/app/DemoBanner";
import { StatGrid } from "@/components/app/StatCard";
import { ProgressBar } from "@/components/app/ProgressBar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Academia de IA",
  robots: { index: false, follow: false },
};

export default async function AcademiaPage() {
  const ctx = await getSessionContext();
  const courses = await getCourses(ctx.user?.id);

  const totalLessons = courses.reduce((a, c) => a + c.lessonsCount, 0);
  const completed = courses.reduce((a, c) => a + c.completedCount, 0);
  const finishedCourses = courses.filter(
    (c) => c.lessonsCount > 0 && c.completedCount >= c.lessonsCount
  ).length;

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <PageHeader
        eyebrow="Academia de IA"
        title="Aprende ejecutando"
        subtitle="Rutas prácticas para dominar la IA mientras completas trabajo real."
      />

      <StatGrid
        stats={[
          { label: "Rutas disponibles", value: String(courses.length) },
          { label: "Lecciones completadas", value: `${completed}/${totalLessons}` },
          { label: "Rutas terminadas", value: String(finishedCourses) },
          {
            label: "Progreso global",
            value: `${totalLessons ? Math.round((completed / totalLessons) * 100) : 0}%`,
          },
        ]}
      />

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Rutas de aprendizaje</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.id} className="glass flex flex-col p-6">
              <div className="mb-4 flex items-center justify-between">
                <Badge>{c.level}</Badge>
                <span className="font-mono text-xs text-mist">
                  {c.duration_label}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-mist">{c.summary}</p>

              <div className="mt-5">
                <ProgressBar value={c.completedCount} total={c.lessonsCount} />
              </div>

              <Button as="a" href={`/academia/${c.slug}`} className="mt-6 w-full">
                {c.completedCount > 0 ? "Continuar" : "Empezar ruta"}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
