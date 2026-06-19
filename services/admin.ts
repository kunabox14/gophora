import { adminConfigured, createAdminClient } from "@/lib/supabase/admin";

export type AdminProject = {
  id: string;
  title: string;
  category: string;
  status: "live" | "delivered";
  deadline_label: string;
};

export type Delivery = {
  id: string;
  user: string;
  mission: string;
  project: string;
  status: "joined" | "submitted" | "approved" | "rejected";
};

export type AdminUser = {
  id: string;
  name: string;
  role: string;
  joined: string;
};

export type AdminOverview = {
  stats: { label: string; value: string }[];
  pending: Delivery[];
};

// ---------------------------- DEMO ----------------------------
const demoProjects: AdminProject[] = [
  { id: "p1", title: "Video promocional para BIZHUB", category: "Marketing", status: "live", deadline_label: "En 48h" },
  { id: "p2", title: "Web App ORIGEN", category: "Web", status: "live", deadline_label: "En 72h" },
  { id: "p3", title: "Red social a medida", category: "Producto", status: "live", deadline_label: "En 5 días" },
  { id: "p4", title: "Identidad de marca para cafetería", category: "Diseño", status: "delivered", deadline_label: "Entregado" },
];

const demoDeliveries: Delivery[] = [
  { id: "d1", user: "Mariana G.", mission: "Guion para video promocional", project: "Video promocional para BIZHUB", status: "submitted" },
  { id: "d2", user: "Diego R.", mission: "Maquetar landing de producto", project: "Web App ORIGEN", status: "submitted" },
  { id: "d3", user: "Lucía P.", mission: "Sistema de iconos", project: "Identidad de marca para cafetería", status: "submitted" },
];

const demoUsers: AdminUser[] = [
  { id: "u1", name: "Mariana G.", role: "pro", joined: "2026-05-12" },
  { id: "u2", name: "Diego R.", role: "explorer", joined: "2026-05-28" },
  { id: "u3", name: "Lucía P.", role: "explorer", joined: "2026-06-03" },
  { id: "u4", name: "Admin GOPHORA", role: "admin", joined: "2026-01-04" },
];

const demoOverview: AdminOverview = {
  stats: [
    { label: "Usuarios", value: "1.284" },
    { label: "Proyectos activos", value: "23" },
    { label: "Entregas pendientes", value: "9" },
    { label: "Ingresos (mes)", value: "$48.2k" },
  ],
  pending: demoDeliveries,
};

// ---------------------------- QUERIES ----------------------------
function fmtDate(d?: string | null) {
  if (!d) return "—";
  return new Date(d).toISOString().slice(0, 10);
}

export async function getAdminOverview(): Promise<AdminOverview> {
  if (!adminConfigured) return demoOverview;
  try {
    const db = createAdminClient();
    const [users, live, pending] = await Promise.all([
      db.from("profiles").select("*", { count: "exact", head: true }),
      db.from("projects").select("*", { count: "exact", head: true }).eq("status", "live"),
      db.from("participations").select("*", { count: "exact", head: true }).eq("status", "submitted"),
    ]);
    const deliveries = await getPendingDeliveries();
    return {
      stats: [
        { label: "Usuarios", value: String(users.count ?? 0) },
        { label: "Proyectos activos", value: String(live.count ?? 0) },
        { label: "Entregas pendientes", value: String(pending.count ?? 0) },
        { label: "Ingresos (mes)", value: "—" },
      ],
      pending: deliveries,
    };
  } catch {
    return demoOverview;
  }
}

export async function getAdminProjects(): Promise<AdminProject[]> {
  if (!adminConfigured) return demoProjects;
  try {
    const db = createAdminClient();
    const { data, error } = await db
      .from("projects")
      .select("id,title,category,status,deadline_label")
      .order("created_at", { ascending: false });
    if (error || !data?.length) return demoProjects;
    return data as AdminProject[];
  } catch {
    return demoProjects;
  }
}

export async function getPendingDeliveries(): Promise<Delivery[]> {
  if (!adminConfigured) return demoDeliveries;
  try {
    const db = createAdminClient();
    const { data, error } = await db
      .from("participations")
      .select("id,status,user_id,missions(title,projects(title))")
      .eq("status", "submitted")
      .order("created_at", { ascending: false });
    if (error || !data?.length) return demoDeliveries;

    type Row = {
      id: string;
      status: Delivery["status"];
      user_id: string;
      missions: { title: string | null; projects: { title: string | null } | null } | null;
    };
    const rows = data as unknown as Row[];

    const ids = Array.from(new Set(rows.map((r) => r.user_id)));
    const { data: profs } = await db
      .from("profiles")
      .select("id,full_name")
      .in("id", ids);
    const nameById = new Map(
      (profs ?? []).map((p) => [p.id as string, (p.full_name as string) ?? null])
    );

    return rows.map((r) => ({
      id: r.id,
      status: r.status,
      user: nameById.get(r.user_id) ?? `Usuario ${r.user_id.slice(0, 6)}`,
      mission: r.missions?.title ?? "Misión",
      project: r.missions?.projects?.title ?? "Proyecto",
    }));
  } catch {
    return demoDeliveries;
  }
}

export async function getAdminUsers(): Promise<AdminUser[]> {
  if (!adminConfigured) return demoUsers;
  try {
    const db = createAdminClient();
    const { data, error } = await db
      .from("profiles")
      .select("id,full_name,role,created_at")
      .order("created_at", { ascending: false });
    if (error || !data?.length) return demoUsers;
    return data.map((p) => ({
      id: p.id as string,
      name: (p.full_name as string) ?? `Usuario ${(p.id as string).slice(0, 6)}`,
      role: (p.role as string) ?? "explorer",
      joined: fmtDate(p.created_at as string),
    }));
  } catch {
    return demoUsers;
  }
}
