export function DemoBanner() {
  return (
    <div className="mb-6 rounded-xl border border-flame/30 bg-flame/[0.06] px-4 py-3 text-sm text-mist-strong">
      <span className="font-mono text-xs uppercase tracking-wider text-flame">
        Modo demo
      </span>{" "}
      — estás viendo datos de ejemplo. Conecta Supabase (ver{" "}
      <span className="font-mono">README.md</span>) para usar datos reales y tu
      propia sesión.
    </div>
  );
}
