import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Accede a tu cuenta de GOPHORA y sigue ejecutando proyectos reales.",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Bienvenido de vuelta"
      subtitle="Entra para retomar tus misiones y cobrar tus entregas."
      footer={
        <>
          ¿No tienes cuenta?{" "}
          <a href="/signup" className="text-flame hover:underline">
            Empieza gratis
          </a>
        </>
      }
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
