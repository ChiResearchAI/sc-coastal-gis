import type { Figure } from "./api";

/** One blue, light to dark: a darker county has a higher figure. */
export const RAMP = ["#b6d5f8", "#6aabf1", "#2370cd", "#0e3d7e"];

export interface MapClass { color: string; low: number; high: number; fips: string[] }

/** Splits the counties into up to four equal groups. Counties with the same figure stay together. */
export function classify(figures: Figure[]): MapClass[] {
  const ranked = [...figures].sort((a, b) => a.value - b.value);
  const size = ranked.length / RAMP.length;
  const classes: MapClass[] = [];
  ranked.forEach((figure, i) => {
    const color = RAMP[Math.floor(i / size)];
    const last = classes[classes.length - 1];
    if (last && (last.color === color || last.high === figure.value)) {
      last.high = figure.value;
      last.fips.push(figure.fips);
    } else classes.push({ color, low: figure.value, high: figure.value, fips: [figure.fips] });
  });
  return classes;
}
