"use server";

import { revalidatePath } from "next/cache";
import { getAdminContext } from "@/lib/auth";
import { adminConfigured, createAdminClient } from "@/lib/supabase/admin";

async function ensureAdmin() {
  const ctx = await getAdminContext();
  // En modo demo (sin Supabase) permitimos no-op; con Supabase exigimos admin.
  if (ctx.configured && !ctx.isAdmin) {
    throw new Error("No autorizado");
  }
}

export async function decideDelivery(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const decision = String(formData.get("decision") ?? "");
  if (!["approved", "rejected"].includes(decision)) return;

  await ensureAdmin();
  if (adminConfigured && id) {
    const db = createAdminClient();
    await db.from("participations").update({ status: decision }).eq("id", id);
  }
  revalidatePath("/admin/entregas");
  revalidatePath("/admin");
}

export async function setProjectStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!["live", "delivered"].includes(status)) return;

  await ensureAdmin();
  if (adminConfigured && id) {
    const db = createAdminClient();
    await db.from("projects").update({ status }).eq("id", id);
  }
  revalidatePath("/admin/proyectos");
  revalidatePath("/admin");
}

export async function setUserRole(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!["explorer", "pro", "admin"].includes(role)) return;

  await ensureAdmin();
  if (adminConfigured && id) {
    const db = createAdminClient();
    await db.from("profiles").update({ role }).eq("id", id);
  }
  revalidatePath("/admin/usuarios");
}
