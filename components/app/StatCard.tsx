export function StatGrid({
  stats,
}: {
  stats: { label: string; value: string }[];
}) {
  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="glass p-5">
          <dt className="text-sm text-mist">{s.label}</dt>
          <dd className="mt-2 text-2xl font-bold text-mist-strong">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
