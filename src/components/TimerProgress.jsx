export function TimerProgress({ label, max, value }) {
  const normalizedMax = Math.max(1, Number(max));
  const normalizedValue = Math.min(
    normalizedMax,
    Math.max(0, Number(value) || 0),
  );
  const elapsedWidth = `${100 - (normalizedValue / normalizedMax) * 100}%`;

  return (
    <div
      aria-label={label}
      aria-valuemax={normalizedMax}
      aria-valuemin="0"
      aria-valuenow={normalizedValue}
      className="timer-track"
      role="progressbar"
    >
      <span className="timer-fill" />
      <span className="timer-overlay" style={{ width: elapsedWidth }} />
    </div>
  );
}
