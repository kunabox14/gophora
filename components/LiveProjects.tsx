import { getProjects } from "@/services/projects";
import { Section } from "@/components/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export async function LiveProjects() {
  const projects = await getProjects();

  return (
    <Section
      id="proyectos"
      eyebrow="En vivo"
      title="Proyectos ejecutándose ahora"
      subtitle="Mira en vivo cómo se completan trabajos reales con IA. Únete, ve la grabación o participa."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.id}>
            <div className="mb-4 flex items-center justify-between">
              <Badge live={p.status === "live"}>
                {p.status === "live" ? "En ejecución" : "Entregado"}
              </Badge>
              <span className="font-mono text-xs text-mist">{p.category}</span>
            </div>
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-mist">{p.summary}</p>
            <p className="mt-4 font-mono text-xs text-flame">⏱ {p.deadline_label}</p>
            <div className="mt-5 flex gap-2">
              <Button size="md" variant="secondary" className="flex-1">
                Ver detalle
              </Button>
              <Button size="md" className="flex-1">
                Participar
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
