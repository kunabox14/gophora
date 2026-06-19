import { site } from "@/content/site";
import { Section } from "@/components/Section";

export function HowItWorks() {
  return (
    <Section
      id="como-funciona"
      eyebrow="Cómo funciona"
      title="Del registro al pago en 72 horas"
      subtitle="Un camino claro y sin fricción para pasar de explorar a cobrar."
    >
      <ol className="grid gap-5 md:grid-cols-4">
        {site.steps.map((s) => (
          <li key={s.n} className="glass p-6">
            <span className="font-mono text-sm text-flame">{s.n}</span>
            <h3 className="mt-3 font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm text-mist">{s.d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
