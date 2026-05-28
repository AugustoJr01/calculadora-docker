interface InputProps {
  id: string;
  label: string;
  type?: 'number' | 'text';
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  hint?: string;
  error?: string;
}

export function Input({
  id,
  label,
  type = 'number',
  value,
  onChange,
  min,
  max,
  step,
  unit,
  hint,
  error,
}: InputProps) {
  const displayValue = Number.isFinite(value) ? value : '';

  function handleChange(rawValue: string) {
    const trimmed = rawValue.trim();
    if (trimmed === '') {
      onChange(Number.NaN);
      return;
    }

    const parsed = Number(trimmed);
    onChange(parsed);
  }

  return (
    <label htmlFor={id} className="block">
      <span className="mb-1 block text-sm font-medium text-slate-300">{label}</span>
      <div className="relative">
        <input
          id={id}
          type={type}
          min={min}
          max={max}
          step={step}
          value={displayValue}
          onChange={(event) => handleChange(event.target.value)}
          className={`w-full rounded-lg border bg-slate-800 px-3 py-2 pr-14 text-slate-100 outline-none transition placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-cyan-400/40 ${
            error ? 'border-red-400' : 'border-slate-700 focus:border-cyan-400'
          }`}
        />
        {unit ? <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">{unit}</span> : null}
      </div>
      {error ? <span className="mt-1 block text-xs text-red-400">{error}</span> : null}
      {!error && hint ? <span className="mt-1 block text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}
