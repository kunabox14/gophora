"use server";

import { revalidatePath } from "next/cache";
import { getSessionContext } from "@/lib/auth";
import { createServerClient } from "@/lib/supabase/server";

export type NewProjectState = { ok: boolean; message: string } | null;

export async function createProject(
  _prev: NewProjectState,
  formData: FormData
): Promise<NewProjectState> {
  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() || "General";
  const deadline = String(formData.get("deadline_label") ?? "").trim();

  if (!title || !summary) {
    return { ok: false, message: "Completa al menos el título y el resumen." };
  }

  const ctx = await getSessionContext();
  if (!ctx.configured || !ctx.user) {
    return {
      ok: true,
      message:
        "Modo demo: conecta Supabase para publicar proyectos reales. (No se guardó nada.)",
    };
  }

  try {
    const supabase = createServerClient();
    const { error } = await supabase.from("projects").insert({
      title,
      summary,
      category,
      deadline_label: deadline || "Próximamente",
      status: "live",
      owner_id: ctx.user.id,
    });
    if (error) return { ok: false, message: error.message };

    revalidatePath("/empresa");
    return { ok: true, message: "Proyecto publicado correctamente." };
  } catch {
    return { ok: false, message: "No se pudo publicar. Inténtalo de nuevo." };
  }
}
