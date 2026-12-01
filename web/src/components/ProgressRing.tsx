type ProgressRingProps = {
  value: number;
};

export function ProgressRing({ value }: ProgressRingProps) {
  const percent = Math.round(value);

  return (
    <span
      className="progress-ring"
      style={{
        background: `conic-gradient(var(--accent) ${percent * 3.6}deg, var(--ring-track) 0deg)`,
      }}
      role="img"
      aria-label={`Progreso ${percent}%`}
    >
      <span className="progress-ring__value">{percent}%</span>
    </span>
  );
}
