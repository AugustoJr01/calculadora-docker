import { useEffect, useState } from 'react';
import { PRESETS } from '../constants/presets';
import { calculateResources } from '../lib/calculator';
import type { CalculatorInput, CalculatorOutput, PresetId } from '../lib/calculator/types';
import { generateCompose } from '../lib/compose/generateCompose';
import { validateInputs } from '../lib/validation/validateInputs';

const HISTORY_STORAGE_KEY = 'docker-calculator-history';

export interface CalculationHistoryItem {
  id: string;
  createdAt: string;
  input: CalculatorInput;
  output: CalculatorOutput;
  composeYaml: string;
}

export function useCalculator(initialPreset: PresetId = 'api-leve') {
  const [input, setInput] = useState<CalculatorInput>(PRESETS[initialPreset]);
  const [activePreset, setActivePreset] = useState<PresetId | null>(initialPreset);
  const [output, setOutput] = useState<CalculatorOutput | null>(null);
  const [composeYaml, setComposeYaml] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof CalculatorInput, string>>>({});
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [historyHydrated, setHistoryHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      const rawHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (rawHistory) {
        const parsed = JSON.parse(rawHistory) as unknown;
        if (Array.isArray(parsed)) {
          setHistory(parsed as CalculationHistoryItem[]);
        }
      }
    } catch {
      setHistory([]);
    } finally {
      setHistoryHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !historyHydrated) {
      return;
    }
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history, historyHydrated]);

  function applyPreset(presetId: PresetId) {
    setInput(PRESETS[presetId]);
    setActivePreset(presetId);
    setOutput(null);
    setComposeYaml(null);
    setErrors({});
  }

  function updateInput(patch: Partial<CalculatorInput>) {
    setActivePreset(null);
    setInput((current) => ({ ...current, ...patch }));
  }

  function calculate() {
    const result = validateInputs(input);
    setErrors(result.errors);
    if (!result.valid) {
      setOutput(null);
      setComposeYaml(null);
      return;
    }
    const calculated = calculateResources(input);
    const generatedCompose = generateCompose(input, calculated);
    const nextEntry: CalculationHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      input: { ...input },
      output: calculated,
      composeYaml: generatedCompose,
    };

    setOutput(calculated);
    setComposeYaml(generatedCompose);
    setHistory((current) => [nextEntry, ...current].slice(0, 10));
  }

  function reset() {
    applyPreset(initialPreset);
  }

  function restoreHistoryItem(item: CalculationHistoryItem) {
    setInput({ ...item.input });
    setActivePreset(null);
    setOutput(item.output);
    setComposeYaml(item.composeYaml);
    setErrors({});
  }

  function clearHistory() {
    setHistory([]);
  }

  return {
    input,
    updateInput,
    activePreset,
    output,
    composeYaml,
    errors,
    history,
    applyPreset,
    calculate,
    reset,
    restoreHistoryItem,
    clearHistory,
  };
}
