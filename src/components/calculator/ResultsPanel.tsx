import type { CalculatorOutput } from '../../lib/calculator/types';
import { Card } from '../ui/Card';
import { Tooltip } from '../ui/Tooltip';

interface ResultsPanelProps {
  output: CalculatorOutput | null;
}

function formatRam(ramMb: number): string {
  if (ramMb >= 1024) {
    return `${(ramMb / 1024).toFixed(1)} GB`;
  }
  return `${Math.round(ramMb)} MB`;
}

export function ResultsPanel({ output }: ResultsPanelProps) {
  if (!output) {
    return (
      <Card title="Resultados" description="As estimativas aparecem aqui após o cálculo.">
        <p className="text-sm text-slate-400">Preencha os parâmetros e clique em "Calcular recursos".</p>
      </Card>
    );
  }

  const metrics = [
    { key: 'cpu', title: 'CPU', value: `${output.cpuCores.toFixed(2)} cores`, color: 'text-violet-400', tip: 'Cores de CPU estimadas para o serviço app.' },
    { key: 'ram', title: 'RAM', value: formatRam(output.ramMb), color: 'text-blue-400', tip: 'Memória total sugerida com margem de segurança.' },
    { key: 'bandwidth', title: 'Banda', value: `${output.bandwidthMbps.toFixed(1)} Mbps`, color: 'text-emerald-400', tip: 'Taxa de transferência de rede estimada.' },
    { key: 'disk', title: 'Armazenamento', value: `${output.diskGb} GB`, color: 'text-orange-400', tip: 'Espaço em disco para app e banco opcional.' },
  ];

  return (
    <Card title="Resultados estimados" description={`Margem de segurança aplicada: +${Math.round((output.safetyMargin - 1) * 100)}%`}>
      <div className="grid gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <div key={metric.key} className="rounded-lg border border-slate-700 bg-slate-800 p-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-400">{metric.title}</span>
              <Tooltip content={metric.tip}>
                <span className="cursor-help text-xs text-slate-500">?</span>
              </Tooltip>
            </div>
            <p className={`text-lg font-semibold ${metric.color}`}>{metric.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
