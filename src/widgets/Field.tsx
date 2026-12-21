// Zahlenfeld für die Rechner
interface Props {
  label: string;
  value: string;
  onChange(v: string): void;
  min?: number;
  max?: number;
  step?: string;
}

export function NumberField({ label, value, onChange, min = 0, max, step = 'any' }: Props) {
  return (
    <label>
      {label}
      <input
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
