"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createProject, type NewProjectState } from "@/app/(app)/empresa/nuevo/actions";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initial: NewProjectState = null;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? "Publicando…" : "Publicar proyecto"}
    </Button>
  );
}

export function NewProjectForm() {
  const [state, formAction] = useFormState(createProject, initial);

  return (
    <form action={formAction} className="space-y-4">
      <Input id="title" name="title" label="Título del proyecto" placeholder="Ej. Video promocional para BIZHUB" required />

      <label htmlFor="summary" className="block">
        <span className="mb-2 block text-sm font-medium text-mist-strong">
          Resumen
        </span>
        <textarea
          id="summary"
          name="summary"
          rows={3}
          required
          placeholder="Describe el alcance del trabajo en una o dos frases."
          className="w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-mist-strong placeholder:text-mist/60 transition-colors focus-visible:border-flame/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame/30"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="category" name="category" label="Categoría" placeholder="Marketing, Web, Diseño…" />
        <Input id="deadline_label" name="deadline_label" label="Plazo" placeholder="Ej. En 72h" />
      </div>

      {state && (
        <p
          className={state.ok ? "text-sm text-live" : "text-sm text-flame-400"}
          role="status"
        >
          {state.message}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
