export function HowItWorksPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-100">Como calculamos</h1>
      <p className="max-w-3xl text-slate-400">
        As estimativas usam formulas heuristicas para orientar limites iniciais no Docker Compose.
      </p>
      <div className="space-y-3 rounded-xl border border-slate-700 bg-slate-900/80 p-5 font-mono text-sm text-slate-200">
        <p>Banda (Mbps) = (R x P x 8) / 1024 x 1.2</p>
        <p>RAM total (MB) = (ram_base + (R x P x 0.05)) x replicas x 1.2</p>
        <p>CPU (cores) = max(0.25, (R / 500) x fator_tipo) x replicas x 1.2</p>
        <p>Disco (GB) = (1 + (R x 0.001 x dias) + db_opcional) x 1.2</p>
      </div>
      <p className="text-sm text-amber-300">
        Importante: essa calculadora e educacional e nao substitui observabilidade em ambiente real.
      </p>
    </section>
  );
}
