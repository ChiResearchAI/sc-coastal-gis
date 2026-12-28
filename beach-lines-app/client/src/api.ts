import { savedApi } from "./saved";

export interface Beach { id: number; name: string; linesInEffect: string }
export interface Parcel { id: number; pin: string | null; altPin: string | null; county: string; beachName: string }
export interface Source { layer: string; sourceUrl: string; retrievedUtc: string; rowCount: number }
export interface About { sources: Source[] }
export interface AddressResult { matchedAddress: string; nearbyParcels: Parcel[] }

export type Position =
  | "CrossedByBaseline" | "CrossedBySetback" | "CrossedByBoth"
  | "SeawardOfBaseline" | "BetweenLines" | "LandwardOfSetback" | "Undetermined";

export interface LineFinding {
  linesInEffect: string;
  position: Position;
  baselineFt: number | null;
  setbackFt: number | null;
  zone: string | null;
  shorelineYear: number | null;
  rateFtPerYr: number | null;
}

export interface Rates {
  medianFtPerYr: number | null; minFtPerYr: number | null; maxFtPerYr: number | null;
  erodingMiles: number; stableMiles: number; accretingMiles: number; noRateMiles: number;
}

export interface Nourishment {
  id: number; area: string; projectYear: number | null; permit: string | null; sponsor: string | null;
  sandSource: string | null; lengthFt: number | null; sandCubicYards: number | null; totalCost: number | null;
}

export interface BeachRate { beachId: number; name: string; medianFtPerYr: number }

export interface BeachSnapshot {
  beach: Beach;
  baselineMiles: number;
  zones: { zone: string; miles: number }[];
  rates: Rates;
  comparison: BeachRate[];
  nourishments: Nourishment[];
  access: { points: number; withAccessibleAccess: number; withRestrooms: number };
  sources: Source[];
}

export interface ParcelSnapshot {
  parcel: Parcel;
  areaSqFt: number;
  current: LineFinding;
  previous: LineFinding | null;
  accessPointsWithinHalfMile: number;
  beach: BeachSnapshot;
}

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`The service answered with status ${status}.`);
  }
}

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`/api${path}`, { signal });
  if (!response.ok) throw new ApiError(response.status);
  return response.json() as Promise<T>;
}

const service = {
  about: () => get<About>("/about"),
  beaches: () => get<Beach[]>("/beaches"),
  parcels: (q: string) => get<Parcel[]>(`/parcels?q=${encodeURIComponent(q)}`),
  address: (q: string) => get<AddressResult>(`/addresses?q=${encodeURIComponent(q)}`),
  beachSnapshot: (id: number, signal?: AbortSignal) => get<BeachSnapshot>(`/beaches/${id}/snapshot`, signal),
  parcelSnapshot: (id: number, signal?: AbortSignal) => get<ParcelSnapshot>(`/parcels/${id}/snapshot`, signal),
};

/** The copy hosted without a server answers from saved files. */
export const SAVED = import.meta.env.VITE_STATIC === "true";
export const api = SAVED ? savedApi : service;
