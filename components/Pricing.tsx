import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <Section
      id="precios"
      eyebrow="Precios"
      title="Empieza gratis. Escala cuando quieras."
      subtitle="Sin permanencia. Cambia o cancela tu plan en cualquier momento."
    >
      <div className="grid items-stretch gap-5 md:grid-cols-3">
        {site.pricing.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "glass relative flex flex-col p-8",
              plan.highlight && "border-flame/40 bg-flame/[0.04]"
            )}
          >
            {plan.highlight && (
              <div className="absolute -top-3 left-8">
                <Badge live className="border-flame/40 bg-ink-900">
                  Más popular
                </Badge>
              </div>
            )}
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="mt-3 text-3xl font-bold">{plan.price}</p>
            <p className="mt-2 text-sm text-mist">{plan.desc}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 text-flame" aria-hidden>
                    ✓
                  </span>
                  <span className="text-mist-strong">{f}</span>
                </li>
              ))}
            </ul>
            <Button
              as="a"
              href="/signup"
              variant={plan.highlight ? "primary" : "secondary"}
              className="mt-8 w-full"
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </Section>
  );
}
