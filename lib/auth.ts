import { createServerClient } from "@/lib/supabase/server";
import type { User } from "@supabase/supabase-js";

export const supabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export type SessionContext = {
  configured: boolean;
  demo: boolean;
  user: User | null;
  displayName: string;
};

/**
 * Contexto de sesión para el área autenticada.
 * - Sin Supabase configurado -> modo demo (sin redirección).
 * - Con Supabase y sin usuario -> el layout redirige a /login.
 */
export async function getSessionContext(): Promise<SessionContext> {
  if (!supabaseConfigured) {
    return { configured: false, demo: true, user: null, displayName: "Invitado" };
  }

  try {
    const supabase = createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const displayName =
      (user?.user_metadata?.full_name as string | undefined) ??
      user?.email?.split("@")[0] ??
      "Explorer";

    return { configured: true, demo: !user, user, displayName };
  } catch {
    return { configured: false, demo: true, user: null, displayName: "Invitado" };
  }
}

export type AdminContext = SessionContext & { isAdmin: boolean };

/**
 * Contexto para el área de administración.
 * - Sin Supabase configurado -> modo demo (isAdmin tratado como acceso demo).
 * - Con Supabase y sin sesión -> el layout redirige a /login.
 * - Con Supabase y sesión sin rol admin -> el layout redirige fuera.
 */
export async function getAdminContext(): Promise<AdminContext> {
  const base = await getSessionContext();
  if (!base.configured || !base.user) {
    return { ...base, isAdmin: false };
  }

  try {
    const supabase = createServerClient();
    const { data } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", base.user.id)
      .single();
    return { ...base, isAdmin: data?.role === "admin" };
  } catch {
    return { ...base, isAdmin: false };
  }
}
