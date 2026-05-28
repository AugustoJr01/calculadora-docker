import { PRESETS } from '../../constants/presets';
import type { AppType, CalculatorInput, PresetId } from '../../lib/calculator/types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Checkbox } from '../ui/Checkbox';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface CalculatorFormProps {
  input: CalculatorInput;
  errors: Partial<Record<keyof CalculatorInput, string>>;
  activePreset: PresetId | null;
  onInputChange: (patch: Partial<CalculatorInput>) => void;
  onPresetSelect: (presetId: PresetId) => void;
  onCalculate: () => void;
  onReset: () => void;
}

const presetLabels: Record<PresetId, string> = {
  'api-leve': 'API leve',
  'api-db': 'API + DB',
  worker: 'Worker',
};

export function CalculatorForm({
  input,
  errors,
  activePreset,
  onInputChange,
  onPresetSelect,
  onCalculate,
  onReset,
}: CalculatorFormProps) {
  return (
    <Card title="Parâmetros de entrada" description="Defina a carga da aplicação para estimar recursos.">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PRESETS) as PresetId[]).map((presetId) => (
            <button
              key={presetId}
              type="button"
              onClick={() => onPresetSelect(presetId)}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${
                activePreset === presetId
                  ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300'
                  : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {presetLabels[presetId]}
            </button>
          ))}
        </div>

        <Input
          id="requestsPerSecond"
          label="Requisições por segundo"
          value={input.requestsPerSecond}
          unit="req/s"
          min={1}
          max={100000}
          step={1}
          hint="Faixa: 1 a 100.000"
          error={errors.requestsPerSecond}
          onChange={(value) => onInputChange({ requestsPerSecond: value })}
        />

        <Input
          id="payloadKb"
          label="Payload médio"
          value={input.payloadKb}
          unit="KB"
          min={0.1}
          max={10240}
          step={0.1}
          hint="Faixa: 0,1 a 10.240 KB"
          error={errors.payloadKb}
          onChange={(value) => onInputChange({ payloadKb: value })}
        />

        <Input
          id="replicas"
          label="Número de réplicas"
          value={input.replicas}
          min={1}
          max={50}
          step={1}
          hint="Faixa: 1 a 50"
          error={errors.replicas}
          onChange={(value) => onInputChange({ replicas: value })}
        />

        <Select
          id="appType"
          label="Tipo de aplicação"
          value={input.appType}
          onChange={(value) => onInputChange({ appType: value as AppType })}
          options={[
            { value: 'api', label: 'API' },
            { value: 'web-estatica', label: 'Web estática' },
            { value: 'worker', label: 'Worker' },
          ]}
        />

        <Checkbox
          id="includeDatabase"
          label="Incluir banco PostgreSQL"
          description="Adiciona serviço db e volume no docker-compose."
          checked={input.includeDatabase}
          onChange={(checked) => onInputChange({ includeDatabase: checked })}
        />

        <Input
          id="retentionDays"
          label="Retenção de logs/dados"
          value={input.retentionDays}
          unit="dias"
          min={1}
          max={365}
          step={1}
          hint="Faixa: 1 a 365"
          error={errors.retentionDays}
          onChange={(value) => onInputChange({ retentionDays: value })}
        />

        <div className="flex gap-2 pt-1">
          <Button type="button" onClick={onCalculate} className="flex-1">
            Calcular recursos
          </Button>
          <Button type="button" variant="ghost" onClick={onReset}>
            Limpar
          </Button>
        </div>
      </div>
    </Card>
  );
}
