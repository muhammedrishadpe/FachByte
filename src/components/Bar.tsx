/** Fortschrittsbalken, value von 0 bis 1 */
export function Bar({
  value,
  className = '',
  label = 'Fortschritt',
}: {
  value: number;
  className?: string;
  label?: string;
}) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <span
      className={`bar ${className}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <i style={{ width: `${pct}%` }} />
    </span>
  );
}
