import { createServerClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/auth";

export type CompanyProject = {
  id: string;
  title: string;
  category: string;
  status: "live" | "delivered";
  applicants: number;
  deadline_label: string;
};

export type CompanyData = {
  stats: { label: string; value: string }[];
  projects: CompanyProject[];
};

const demo: CompanyData = {
  stats: [
    { label: "Proyectos publicados", value: "8" },
    { label: "En ejecución", value: "3" },
    { label: "Postulantes", value: "47" },
    { label: "Entregas por aprobar", value: "5" },
  ],
  projects: [
    {
      id: "p1",
      title: "Video promocional para BIZHUB",
      category: "Marketing",
      status: "live",
      applicants: 12,
      deadline_label: "En 48h",
    },
    {
      id: "p2",
      title: "Web App ORIGEN",
      category: "Web",
      status: "live",
      applicants: 21,
      deadline_label: "En 72h",
    },
    {
      id: "p3",
      title: "Identidad de marca para cafetería",
      category: "Diseño",
      status: "delivered",
      applicants: 14,
      deadline_label: "Entregado",
    },
  ],
};

type ProjectRow = {
  id: string;
  title: string;
  category: string;
  status: "live" | "delivered";
  deadline_label: string;
};

export async function getCompanyData(userId?: string): Promise<CompanyData> {
  if (!supabaseConfigured || !userId) return demo;

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("projects")
      .select("id,title,category,status,deadline_label")
      .eq("owner_id", userId)
      .order("created_at", { ascending: false });

    if (error || !data?.length) return demo;

    const rows = data as ProjectRow[];
    const projects: CompanyProject[] = rows.map((p) => ({
      ...p,
      applicants: 0,
    }));

    const live = projects.filter((p) => p.status === "live");

    return {
      stats: [
        { label: "Proyectos publicados", value: String(projects.length) },
        { label: "En ejecución", value: String(live.length) },
        { label: "Postulantes", value: "—" },
        { label: "Entregas por aprobar", value: "—" },
      ],
      projects,
    };
  } catch {
    return demo;
  }
}
