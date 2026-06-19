import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { Card } from "@/components/ui/Card";

export function Audience() {
  return (
    <Section
      eyebrow="Para quién"
      title="Hecho para quienes quieren avanzar"
      subtitle="No importa de dónde vengas: si quieres ejecutar y crecer, GOPHORA es para ti."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {site.audience.map((a) => (
          <Card key={a.t}>
            <h3 className="text-lg font-semibold">{a.t}</h3>
            <p className="mt-2 text-sm text-mist">{a.d}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
