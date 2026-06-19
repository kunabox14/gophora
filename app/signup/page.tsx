import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Empezar gratis",
  description:
    "Crea tu cuenta gratis en GOPHORA y ejecuta tu primer proyecto real con IA.",
  robots: { index: false, follow: true },
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Empieza a ejecutar hoy"
      subtitle="Crea tu cuenta gratis, elige tu primera misión y cobra al aprobarse."
      footer={
        <>
          ¿Ya tienes cuenta?{" "}
          <a href="/login" className="text-flame hover:underline">
            Entrar
          </a>
        </>
      }
    >
      <AuthForm mode="signup" />
    </AuthShell>
  );
}
