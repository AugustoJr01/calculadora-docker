import { useEffect, useState } from 'react';
import { CalculatorForm } from '../components/calculator/CalculatorForm';
import { ComposePreview } from '../components/calculator/ComposePreview';
import { ResultsPanel } from '../components/calculator/ResultsPanel';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useCalculator } from '../hooks/useCalculator';

function formatDateTime(isoDate: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(isoDate));
}

export function HomePage() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const { input, activePreset, output, composeYaml, errors, history, updateInput, applyPreset, calculate, reset, restoreHistoryItem, clearHistory } =
    useCalculator('api-leve');

  useEffect(() => {
    if (copyStatus === 'idle') {
      return;
    }
    const timer = setTimeout(() => setCopyStatus('idle'), 1800);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  async function copyYaml() {
    if (!composeYaml) {
      return;
    }
    try {
      await navigator.clipboard.writeText(composeYaml);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  function downloadYaml() {
    if (!composeYaml) {
      return;
    }
    const blob = new Blob([composeYaml], { type: 'text/yaml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'docker-compose.yml';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-100">Calculadora de Recursos Docker</h1>
        <p className="mt-2 max-w-3xl text-slate-400">
          Estime CPU, RAM, banda e armazenamento a partir da carga da sua aplicacao e gere um <code>docker-compose.yml</code> pronto para usar.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <CalculatorForm
            input={input}
            errors={errors}
            activePreset={activePreset}
            onInputChange={updateInput}
            onPresetSelect={applyPreset}
            onCalculate={calculate}
            onReset={reset}
          />
        </div>
        <div className="space-y-6 md:col-span-7">
          <ResultsPanel output={output} />
          <Card title="Historico recente" description="Ultimos 10 calculos salvos no localStorage do navegador.">
            {history.length === 0 ? (
              <p className="text-sm text-slate-400">Nenhum calculo salvo ainda.</p>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-end">
                  <Button size="sm" variant="ghost" onClick={clearHistory}>
                    Limpar historico
                  </Button>
                </div>
                {history.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => restoreHistoryItem(entry)}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-left transition hover:bg-slate-700"
                  >
                    <span className="text-xs text-slate-300">
                      {entry.input.requestsPerSecond} req/s · {entry.input.payloadKb} KB · {entry.input.replicas} replicas
                    </span>
                    <span className="text-xs text-slate-500">{formatDateTime(entry.createdAt)}</span>
                  </button>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      <ComposePreview yaml={composeYaml} onCopy={copyYaml} onDownload={downloadYaml} copyStatus={copyStatus} />
    </section>
  );
}
