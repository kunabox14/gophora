import { createServerClient } from "@/lib/supabase/server";

export type Project = {
  id: string;
  title: string;
  summary: string;
  category: string;
  status: "live" | "delivered";
  deadline_label: string;
};

const fallback: Project[] = [
  {
    id: "1",
    title: "Video promocional para BIZHUB",
    summary: "Pieza de marketing para el lanzamiento de su nueva línea de equipos.",
    category: "Marketing",
    status: "live",
    deadline_label: "En 48h",
  },
  {
    id: "2",
    title: "Campaña GOPHORA Explorers",
    summary: "Concepto creativo y guion para una campaña de comunidad.",
    category: "Marketing",
    status: "delivered",
    deadline_label: "Entregado",
  },
  {
    id: "3",
    title: "Web App ORIGEN",
    summary: "Comercio por suscripción de productos orgánicos de origen local.",
    category: "Web",
    status: "live",
    deadline_label: "En 72h",
  },
  {
    id: "4",
    title: "Red social a medida",
    summary: "Plataforma social completa para una comunidad de nicho.",
    category: "Producto",
    status: "live",
    deadline_label: "En 5 días",
  },
  {
    id: "5",
    title: "Dashboard de métricas para SaaS",
    summary: "Panel de analítica con visualizaciones en tiempo real.",
    category: "Datos",
    status: "live",
    deadline_label: "En 60h",
  },
  {
    id: "6",
    title: "Identidad de marca para cafetería",
    summary: "Sistema visual completo: logo, paleta y aplicaciones.",
    category: "Diseño",
    status: "delivered",
    deadline_label: "Entregado",
  },
];

export async function getProjects(): Promise<Project[]> {
  // Funciona sin Supabase: si no hay variables de entorno o falla la consulta,
  // devolvemos datos de respaldo para que la home siempre renderice.
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return fallback;
  }

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("projects")
      .select("id,title,summary,category,status,deadline_label")
      .order("created_at", { ascending: false })
      .limit(6);

    if (error || !data?.length) return fallback;
    return data as Project[];
  } catch {
    return fallback;
  }
}
