import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/auth";

export async function POST(request: Request) {
  if (supabaseConfigured) {
    try {
      const supabase = createServerClient();
      await supabase.auth.signOut();
    } catch {
      // Modo demo o error de red: continuamos al home igualmente.
    }
  }
  return NextResponse.redirect(new URL("/", request.url), { status: 303 });
}
