export type AppType = 'api' | 'web-estatica' | 'worker';
export type PresetId = 'api-leve' | 'api-db' | 'worker';

export interface CalculatorInput {
  requestsPerSecond: number;
  payloadKb: number;
  replicas: number;
  appType: AppType;
  includeDatabase: boolean;
  retentionDays: number;
}

export interface CalculatorOutput {
  cpuCores: number;
  ramMb: number;
  bandwidthMbps: number;
  diskGb: number;
  safetyMargin: number;
}
