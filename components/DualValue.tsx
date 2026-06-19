import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { Badge } from "@/components/ui/Badge";

export function DualValue() {
  const { dualValue } = site;
  return (
    <Section
      id="capacitate"
      eyebrow={dualValue.eyebrow}
      title={dualValue.title}
      subtitle={dualValue.subtitle}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {dualValue.columns.map((c) => (
          <div key={c.t} className="glass p-8">
            <Badge>{c.tag}</Badge>
            <h3 className="mt-4 text-2xl font-bold">{c.t}</h3>
            <p className="mt-3 text-mist">{c.d}</p>
            <ul className="mt-6 space-y-3">
              {c.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 text-flame" aria-hidden>
                    ✓
                  </span>
                  <span className="text-mist-strong">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
