import type { AppType, CalculatorInput, CalculatorOutput } from './types';

const RAM_BASE: Record<AppType, number> = {
  api: 128,
  'web-estatica': 64,
  worker: 256,
};

const CPU_FACTOR: Record<AppType, number> = {
  api: 1.0,
  'web-estatica': 0.5,
  worker: 1.5,
};

const SAFETY_MARGIN = 1.2;

function roundCpu(cores: number): number {
  return Math.max(0.25, Math.ceil(cores * 4) / 4);
}

/** Fórmulas heurísticas — PRD §7 */
export function calculateResources(input: CalculatorInput): CalculatorOutput {
  const { requestsPerSecond: r, payloadKb: p, replicas: n, appType, includeDatabase, retentionDays: d } = input;

  const bandwidthMbps = ((r * p * 8) / 1024) * SAFETY_MARGIN;

  const ramMb = (RAM_BASE[appType] + r * p * 0.05) * n * SAFETY_MARGIN;

  const cpuCores = roundCpu(Math.max(0.25, (r / 500) * CPU_FACTOR[appType]) * n * SAFETY_MARGIN);

  const diskApp = 1 + r * 0.001 * d;
  const diskDb = includeDatabase ? 2 + r * 0.01 * d : 0;
  const diskGb = Math.max(1, Math.ceil((diskApp + diskDb) * SAFETY_MARGIN));

  return {
    cpuCores,
    ramMb,
    bandwidthMbps,
    diskGb,
    safetyMargin: SAFETY_MARGIN,
  };
}
