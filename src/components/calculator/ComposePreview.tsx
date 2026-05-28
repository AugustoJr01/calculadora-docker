import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface ComposePreviewProps {
  yaml: string | null;
  onCopy: () => void;
  onDownload: () => void;
  copyStatus: 'idle' | 'copied' | 'error';
}

export function ComposePreview({ yaml, onCopy, onDownload, copyStatus }: ComposePreviewProps) {
  return (
    <Card title="docker-compose.yml" description="Template customizado com base no cálculo atual.">
      {!yaml ? (
        <p className="text-sm text-slate-400">O YAML será exibido aqui após um cálculo válido.</p>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={onCopy}>
              {copyStatus === 'copied' ? 'Copiado!' : copyStatus === 'error' ? 'Erro ao copiar' : 'Copiar YAML'}
            </Button>
            <Button variant="ghost" onClick={onDownload}>
              Baixar arquivo
            </Button>
          </div>
          <pre className="max-h-96 overflow-auto rounded-lg border border-slate-700 bg-[#0d1117] p-4 text-xs text-[#e6edf3]">
            <code>{yaml}</code>
          </pre>
        </div>
      )}
    </Card>
  );
}
