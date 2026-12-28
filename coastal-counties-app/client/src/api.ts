export type Unit = "Count" | "Percent" | "Years" | "Dollars" | "Density";

export interface Figure {
  fips: string; value: number; margin: number | null; rating: string | null;
  earlier: number | null; earlierMargin: number | null;
  change: number | null; changeIsClear: boolean | null;
}
export interface Indicator {
  key: string; group: string; label: string; unit: Unit; description: string; sourceName: string;
  period: string; earlierPeriod: string | null; counties: Figure[]; state: Figure | null;
}
export interface County { fips: string; name: string; landSqMi: number }
export interface Source { layer: string; period: string; sourceUrl: string; retrievedUtc: string }
export interface Dashboard { counties: County[]; indicators: Indicator[]; sources: Source[] }

/** The saved copy keeps the service's own answers as files under data/. */
export const SAVED = import.meta.env.VITE_STATIC === "true";
const ROOT = SAVED ? `${import.meta.env.BASE_URL}data` : "/api";

export const SHAPES_URL = `${ROOT}/counties.geojson`;
export const CSV_URL = `${ROOT}/coastal-counties.csv`;

export async function loadDashboard(): Promise<Dashboard> {
  const response = await fetch(SAVED ? `${ROOT}/dashboard.json` : `${ROOT}/dashboard`);
  if (!response.ok) throw new Error(`The service answered with status ${response.status}.`);
  return response.json() as Promise<Dashboard>;
}
