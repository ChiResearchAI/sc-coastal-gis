import type { Indicator } from "../api";
import type { MapClass } from "../classes";
import { value } from "../format";

export function Legend({ indicator, classes }: { indicator: Indicator; classes: MapClass[] }) {
  return (
    <div className="legend">
      <strong>{indicator.label}</strong>
      <ul aria-label={`Map key for ${indicator.label}`}>
        {classes.map((c) => (
          <li key={c.color}>
            <span className="swatch" style={{ background: c.color }} aria-hidden="true" />
            {c.low === c.high ? value(c.low, indicator.unit) : `${value(c.low, indicator.unit)} to ${value(c.high, indicator.unit)}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
