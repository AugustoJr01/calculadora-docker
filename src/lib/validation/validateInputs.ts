import type { CalculatorInput } from '../calculator/types';

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CalculatorInput, string>>;
}

function rangeError(
  value: number,
  min: number,
  max: number,
  rangeMessage: string,
  requiredMessage = 'Informe um valor numérico válido.',
): string | undefined {
  if (!Number.isFinite(value)) {
    return requiredMessage;
  }
  if (value < min || value > max) {
    return rangeMessage;
  }
  return undefined;
}

/** RF-09 — validação conforme faixas do PRD */
export function validateInputs(input: CalculatorInput): ValidationResult {
  const errors: ValidationResult['errors'] = {};

  const requestsPerSecondError = rangeError(
    input.requestsPerSecond,
    1,
    100_000,
    'Informe entre 1 e 100.000 req/s.',
  );
  if (requestsPerSecondError) {
    errors.requestsPerSecond = requestsPerSecondError;
  }

  const payloadKbError = rangeError(
    input.payloadKb,
    0.1,
    10_240,
    'Informe entre 0,1 e 10.240 KB.',
  );
  if (payloadKbError) {
    errors.payloadKb = payloadKbError;
  }

  const replicasError = rangeError(input.replicas, 1, 50, 'Informe entre 1 e 50 réplicas.');
  if (replicasError) {
    errors.replicas = replicasError;
  } else if (!Number.isInteger(input.replicas)) {
    errors.replicas = 'Informe um número inteiro de réplicas.';
  }

  const retentionDaysError = rangeError(input.retentionDays, 1, 365, 'Informe entre 1 e 365 dias.');
  if (retentionDaysError) {
    errors.retentionDays = retentionDaysError;
  } else if (!Number.isInteger(input.retentionDays)) {
    errors.retentionDays = 'Informe um número inteiro de dias.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
