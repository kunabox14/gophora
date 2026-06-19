import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 pb-24 sm:pt-28">
      <div className="container-px text-center">
        <div className="animate-riseIn">
          <Badge live>{site.hero.badge}</Badge>
        </div>

        <h1 className="mx-auto mt-6 max-w-4xl text-balance text-5xl font-bold leading-[1.05] tracking-tight animate-riseIn sm:text-7xl">
          {site.hero.title}{" "}
          <span className="bg-gradient-to-r from-flame to-flame-400 bg-clip-text text-transparent">
            {site.hero.titleAccent}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-mist animate-riseIn">
          {site.hero.sub}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 animate-riseIn sm:flex-row">
          <Button size="lg" as="a" href="#proyectos">
            {site.hero.primary}
          </Button>
          <Button size="lg" variant="secondary" as="a" href="/signup">
            {site.hero.secondary}
          </Button>
        </div>

        <p className="mt-6 font-mono text-xs text-mist animate-riseIn">
          Sin tarjeta · Sin experiencia previa · Pago al aprobar la entrega
        </p>
      </div>
    </section>
  );
}
