import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-px">
        <div className="glass relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(40rem 20rem at 50% 0%, rgba(255,90,31,0.18), transparent 70%)",
            }}
            aria-hidden
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-4xl font-bold sm:text-5xl">
              {site.finalCta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-mist">{site.finalCta.sub}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" as="a" href="/signup">
                {site.finalCta.primary}
              </Button>
              <Button size="lg" variant="secondary" as="a" href="#proyectos">
                {site.finalCta.secondary}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
