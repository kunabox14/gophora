import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { Card } from "@/components/ui/Card";

export function Testimonials() {
  return (
    <Section
      eyebrow="Comunidad"
      title="Historias reales de quienes ya ejecutan"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {site.testimonials.map((t) => (
          <Card key={t.a}>
            <p className="text-flame" aria-hidden>
              ★★★★★
            </p>
            <blockquote className="mt-4 text-mist-strong">“{t.q}”</blockquote>
            <footer className="mt-6">
              <p className="font-semibold">{t.a}</p>
              <p className="text-sm text-mist">{t.r}</p>
            </footer>
          </Card>
        ))}
      </div>
    </Section>
  );
}
