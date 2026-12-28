import { BASELINE_COLOR, SETBACK_COLOR } from "./layers";

function Key({ color, dashed, label }: { color: string; dashed?: boolean; label: string }) {
  return (
    <li>
      <svg width="34" height="12" aria-hidden="true">
        <rect width="34" height="12" rx="2" fill="#2c3e44" />
        <line x1="4" x2="30" y1="6" y2="6" stroke={color} strokeWidth={dashed ? 2 : 3.5} strokeDasharray={dashed ? "5 4" : undefined} />
      </svg>
      {label}
    </li>
  );
}

export function Legend({ showEarlier }: { showEarlier: boolean }) {
  return (
    <ul className="legend" aria-label="Map key">
      <Key color={BASELINE_COLOR} label="Baseline" />
      <Key color={SETBACK_COLOR} label="Setback line" />
      {showEarlier && <Key color={BASELINE_COLOR} dashed label="Earlier baseline" />}
      {showEarlier && <Key color={SETBACK_COLOR} dashed label="Earlier setback line" />}
    </ul>
  );
}
