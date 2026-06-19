import { site } from "@/content/site";

export function StatsBar() {
  return (
    <div className="container-px">
      <dl className="glass grid grid-cols-2 gap-px overflow-hidden md:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="bg-ink-800/40 p-6 text-center">
            <dt className="text-3xl font-bold text-mist-strong">{s.value}</dt>
            <dd className="mt-1 text-sm text-mist">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
