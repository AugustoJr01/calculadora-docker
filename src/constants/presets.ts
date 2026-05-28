import type { CalculatorInput, PresetId } from '../lib/calculator/types';

export const PRESETS: Record<PresetId, CalculatorInput> = {
  'api-leve': {
    requestsPerSecond: 50,
    payloadKb: 10,
    replicas: 1,
    appType: 'api',
    includeDatabase: false,
    retentionDays: 7,
  },
  'api-db': {
    requestsPerSecond: 200,
    payloadKb: 25,
    replicas: 2,
    appType: 'api',
    includeDatabase: true,
    retentionDays: 7,
  },
  worker: {
    requestsPerSecond: 20,
    payloadKb: 100,
    replicas: 1,
    appType: 'worker',
    includeDatabase: false,
    retentionDays: 7,
  },
};
