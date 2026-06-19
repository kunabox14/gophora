import { createServerClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/auth";

export type Mission = {
  id: string;
  title: string;
  project: string;
  category: string;
  status: "joined" | "submitted" | "approved" | "rejected";
  reward_label: string;
  deadline_label: string;
};

export type ExplorerData = {
  stats: { label: string; value: string }[];
  missions: Mission[];
};

const statusEs: Record<Mission["status"], string> = {
  joined: "En curso",
  submitted: "En revisión",
  approved: "Aprobada",
  rejected: "Rechazada",
};

export function missionStatusLabel(s: Mission["status"]) {
  return statusEs[s];
}

const demo: ExplorerData = {
  stats: [
    { label: "Misiones activas", value: "3" },
    { label: "Entregas aprobadas", value: "12" },
    { label: "Ganancias totales", value: "$1.840" },
    { label: "Racha", value: "6 días" },
  ],
  missions: [
    {
      id: "m1",
      title: "Guion para video promocional",
      project: "Video promocional para BIZHUB",
      category: "Marketing",
      status: "joined",
      reward_label: "$120",
      deadline_label: "En 48h",
    },
    {
      id: "m2",
      title: "Maquetar landing de producto",
      project: "Web App ORIGEN",
      category: "Web",
      status: "submitted",
      reward_label: "$240",
      deadline_label: "En revisión",
    },
    {
      id: "m3",
      title: "Sistema de iconos",
      project: "Identidad de marca para cafetería",
      category: "Diseño",
      status: "approved",
      reward_label: "$90",
      deadline_label: "Cobrado",
    },
  ],
};

type Row = {
  id: string;
  status: Mission["status"];
  missions: {
    title: string | null;
    reward_cents: number | null;
    projects: { title: string | null; category: string | null; deadline_label: string | null } | null;
  } | null;
};

export async function getExplorerData(userId?: string): Promise<ExplorerData> {
  if (!supabaseConfigured || !userId) return demo;

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("participations")
      .select(
        "id,status,missions(title,reward_cents,projects(title,category,deadline_label))"
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error || !data?.length) return demo;

    const rows = data as unknown as Row[];
    const missions: Mission[] = rows.map((r) => ({
      id: r.id,
      title: r.missions?.title ?? "Misión",
      project: r.missions?.projects?.title ?? "Proyecto",
      category: r.missions?.projects?.category ?? "General",
      status: r.status,
      reward_label: r.missions?.reward_cents
        ? `$${(r.missions.reward_cents / 100).toFixed(0)}`
        : "—",
      deadline_label: r.missions?.projects?.deadline_label ?? "—",
    }));

    const approved = missions.filter((m) => m.status === "approved");
    const active = missions.filter(
      (m) => m.status === "joined" || m.status === "submitted"
    );
    const earningsCents = rows
      .filter((r) => r.status === "approved")
      .reduce((acc, r) => acc + (r.missions?.reward_cents ?? 0), 0);

    return {
      stats: [
        { label: "Misiones activas", value: String(active.length) },
        { label: "Entregas aprobadas", value: String(approved.length) },
        { label: "Ganancias totales", value: `$${(earningsCents / 100).toFixed(0)}` },
        { label: "Racha", value: "—" },
      ],
      missions,
    };
  } catch {
    return demo;
  }
}
