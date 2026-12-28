import type { Figure, Indicator, Unit } from "./api";

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const tenth = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function value(n: number, unit: Unit): string {
  switch (unit) {
    case "Percent": return `${tenth.format(n)}%`;
    case "Years": return tenth.format(n);
    case "Dollars": return n >= 999_950 ? `$${tenth.format(n / 1e6)} million` : `$${whole.format(n)}`;
    default: return whole.format(n);
  }
}

/** Short enough for a chart axis. */
export function axis(n: number, unit: Unit): string {
  if (unit === "Percent") return `${whole.format(n)}%`;
  const dollar = unit === "Dollars" ? "$" : "";
  if (n >= 1e6) return `${dollar}${whole.format(n / 1e6)}M`;
  return n >= 1000 ? `${dollar}${whole.format(n / 1000)}K` : `${dollar}${whole.format(n)}`;
}

/** Empty when the source gives no margin, or one too small to show. */
export function margin(n: number | null, unit: Unit): string {
  if (n === null) return "";
  if (unit === "Percent" || unit === "Years") return n < 0.05 ? "" : `± ${tenth.format(n)}`;
  return n < 0.5 ? "" : `± ${unit === "Dollars" ? "$" : ""}${whole.format(n)}`;
}

export function change(figure: Figure, unit: Unit): string {
  if (figure.change === null) return "Not compared";
  if (!figure.changeIsClear) return "No clear change";
  const size = tenth.format(Math.abs(figure.change));
  const amount = unit === "Percent" ? `${size} points` : unit === "Years" ? `${size} years` : `${size}%`;
  return `${figure.change > 0 ? "Up" : "Down"} ${amount}`;
}

/** One sentence that states what the comparison chart shows. */
export function headline(indicator: Indicator, nameOf: (fips: string) => string): string {
  const ranked = [...indicator.counties].sort((a, b) => b.value - a.value);
  const show = (f: Figure) => value(f.value, indicator.unit);
  const [top, bottom] = [ranked[0], ranked[ranked.length - 1]];
  const state = indicator.state && !["Count", "Density"].includes(indicator.unit)
    ? ` The figure for the whole state is ${show(indicator.state)}.` : "";
  return `${nameOf(top.fips)} County is highest at ${show(top)}, and ${nameOf(bottom.fips)} County is lowest at ${show(bottom)}.${state}`;
}
