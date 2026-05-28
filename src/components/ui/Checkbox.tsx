interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  description?: string;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ id, label, checked, description, onChange }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-700 bg-slate-800 p-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-400 focus:ring-cyan-400/40"
      />
      <span>
        <span className="block text-sm font-medium text-slate-200">{label}</span>
        {description ? <span className="block text-xs text-slate-400">{description}</span> : null}
      </span>
    </label>
  );
}
