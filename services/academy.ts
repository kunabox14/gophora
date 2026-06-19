import { createServerClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/auth";

export type Lesson = {
  id: string;
  position: number;
  title: string;
  duration_label: string;
  kind: "video" | "practica" | "reto";
  completed: boolean;
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level: string;
  duration_label: string;
  accent: string;
  lessonsCount: number;
  completedCount: number;
};

const demoLessons: Record<string, Lesson[]> = {
  "fundamentos-ia": [
    { id: "l1", position: 1, title: "Qué es ejecutar con IA", duration_label: "8 min", kind: "video", completed: true },
    { id: "l2", position: 2, title: "Tu primer entregable", duration_label: "12 min", kind: "practica", completed: true },
    { id: "l3", position: 3, title: "Cómo se aprueba una entrega", duration_label: "10 min", kind: "video", completed: false },
    { id: "l4", position: 4, title: "Reto: completa una misión", duration_label: "20 min", kind: "reto", completed: false },
  ],
  "prompts-produccion": [
    { id: "l5", position: 1, title: "Anatomía de un buen prompt", duration_label: "11 min", kind: "video", completed: false },
    { id: "l6", position: 2, title: "Plantillas reutilizables", duration_label: "15 min", kind: "practica", completed: false },
    { id: "l7", position: 3, title: "Iterar hasta la aprobación", duration_label: "14 min", kind: "video", completed: false },
  ],
  "flujos-automatizados": [
    { id: "l8", position: 1, title: "Encadenar herramientas", duration_label: "16 min", kind: "video", completed: false },
    { id: "l9", position: 2, title: "Automatizar entregas", duration_label: "22 min", kind: "practica", completed: false },
    { id: "l10", position: 3, title: "Reto final: flujo 10x", duration_label: "30 min", kind: "reto", completed: false },
  ],
};

const demoCourses: Course[] = [
  {
    id: "c1",
    slug: "fundamentos-ia",
    title: "Fundamentos de IA aplicada",
    summary: "Aprende a usar modelos de IA para ejecutar trabajo real desde cero.",
    level: "Inicial",
    duration_label: "2h 30m",
    accent: "flame",
    lessonsCount: 4,
    completedCount: 2,
  },
  {
    id: "c2",
    slug: "prompts-produccion",
    title: "Prompting de producción",
    summary: "Escribe prompts que generan entregables aprobables, no juguetes.",
    level: "Intermedio",
    duration_label: "3h 10m",
    accent: "live",
    lessonsCount: 3,
    completedCount: 0,
  },
  {
    id: "c3",
    slug: "flujos-automatizados",
    title: "Flujos automatizados con IA",
    summary: "Encadena herramientas de IA para entregar 10x más rápido.",
    level: "Avanzado",
    duration_label: "4h",
    accent: "flame",
    lessonsCount: 3,
    completedCount: 0,
  },
];

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level: string;
  duration_label: string;
  accent: string;
  lessons: { id: string }[] | null;
};

export async function getCourses(userId?: string): Promise<Course[]> {
  if (!supabaseConfigured) return demoCourses;

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("courses")
      .select("id,slug,title,summary,level,duration_label,accent,lessons(id)")
      .order("position", { ascending: true });

    if (error || !data?.length) return demoCourses;

    const rows = data as unknown as CourseRow[];

    let completedByLesson = new Set<string>();
    if (userId) {
      const { data: prog } = await supabase
        .from("lesson_progress")
        .select("lesson_id")
        .eq("user_id", userId)
        .eq("completed", true);
      completedByLesson = new Set((prog ?? []).map((p) => p.lesson_id as string));
    }

    return rows.map((c) => {
      const lessonIds = (c.lessons ?? []).map((l) => l.id);
      return {
        id: c.id,
        slug: c.slug,
        title: c.title,
        summary: c.summary,
        level: c.level,
        duration_label: c.duration_label,
        accent: c.accent,
        lessonsCount: lessonIds.length,
        completedCount: lessonIds.filter((id) => completedByLesson.has(id)).length,
      };
    });
  } catch {
    return demoCourses;
  }
}

export async function getCourseBySlug(
  slug: string,
  userId?: string
): Promise<{ course: Course; lessons: Lesson[] } | null> {
  if (!supabaseConfigured) {
    const course = demoCourses.find((c) => c.slug === slug);
    if (!course) return null;
    return { course, lessons: demoLessons[slug] ?? [] };
  }

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("courses")
      .select(
        "id,slug,title,summary,level,duration_label,accent,lessons(id,position,title,duration_label,kind)"
      )
      .eq("slug", slug)
      .single();

    if (error || !data) {
      const course = demoCourses.find((c) => c.slug === slug);
      if (!course) return null;
      return { course, lessons: demoLessons[slug] ?? [] };
    }

    type DetailRow = {
      id: string;
      slug: string;
      title: string;
      summary: string;
      level: string;
      duration_label: string;
      accent: string;
      lessons:
        | { id: string; position: number; title: string; duration_label: string; kind: Lesson["kind"] }[]
        | null;
    };
    const c = data as unknown as DetailRow;

    let completed = new Set<string>();
    if (userId) {
      const { data: prog } = await supabase
        .from("lesson_progress")
        .select("lesson_id")
        .eq("user_id", userId)
        .eq("completed", true);
      completed = new Set((prog ?? []).map((p) => p.lesson_id as string));
    }

    const lessons: Lesson[] = (c.lessons ?? [])
      .map((l) => ({
        id: l.id,
        position: l.position,
        title: l.title,
        duration_label: l.duration_label,
        kind: l.kind,
        completed: completed.has(l.id),
      }))
      .sort((a, b) => a.position - b.position);

    return {
      course: {
        id: c.id,
        slug: c.slug,
        title: c.title,
        summary: c.summary,
        level: c.level,
        duration_label: c.duration_label,
        accent: c.accent,
        lessonsCount: lessons.length,
        completedCount: lessons.filter((l) => l.completed).length,
      },
      lessons,
    };
  } catch {
    return null;
  }
}
