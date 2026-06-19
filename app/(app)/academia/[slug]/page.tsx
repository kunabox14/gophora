import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSessionContext } from "@/lib/auth";
import { getCourseBySlug } from "@/services/academy";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoBanner } from "@/components/app/DemoBanner";
import { LessonList } from "@/components/app/LessonList";
import { Badge } from "@/components/ui/Badge";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const result = await getCourseBySlug(params.slug);
  return {
    title: result ? result.course.title : "Ruta",
    robots: { index: false, follow: false },
  };
}

export default async function CoursePage({ params }: { params: Params }) {
  const ctx = await getSessionContext();
  const result = await getCourseBySlug(params.slug, ctx.user?.id);
  if (!result) notFound();

  const { course, lessons } = result;

  return (
    <>
      {ctx.demo && <DemoBanner />}

      <a
        href="/academia"
        className="mb-6 inline-block text-sm text-mist hover:text-mist-strong"
      >
        ← Academia de IA
      </a>

      <PageHeader
        eyebrow={`${course.level} · ${course.duration_label}`}
        title={course.title}
        subtitle={course.summary}
        action={<Badge live>En vivo</Badge>}
      />

      <div className="max-w-2xl">
        <LessonList lessons={lessons} persist={!ctx.demo} />
      </div>
    </>
  );
}
