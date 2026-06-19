"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type Mode = "login" | "signup";

const supabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function AuthForm({ mode }: { mode: Mode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(
    null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    if (!supabaseConfigured) {
      setMessage({
        type: "error",
        text: "Conecta Supabase (variables de entorno) para activar el acceso. Revisa el README.",
      });
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage({
          type: "ok",
          text: "Cuenta creada. Revisa tu correo para confirmar y empezar a ejecutar.",
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage({ type: "ok", text: "Sesión iniciada. Redirigiendo…" });
        window.location.href = "/";
      }
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Algo salió mal. Inténtalo de nuevo.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!supabaseConfigured && (
        <div className="rounded-xl border border-flame/30 bg-flame/[0.06] p-3 text-xs text-mist-strong">
          Modo demo: conecta Supabase para habilitar el acceso real.
        </div>
      )}

      <Input
        id="email"
        type="email"
        label="Correo electrónico"
        placeholder="tu@correo.com"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        id="password"
        type="password"
        label="Contraseña"
        placeholder="••••••••"
        autoComplete={mode === "signup" ? "new-password" : "current-password"}
        minLength={6}
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {message && (
        <p
          className={
            message.type === "ok"
              ? "text-sm text-live"
              : "text-sm text-flame-400"
          }
          role="status"
        >
          {message.text}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading
          ? "Procesando…"
          : mode === "signup"
            ? "Crear cuenta gratis"
            : "Entrar"}
      </Button>
    </form>
  );
}
