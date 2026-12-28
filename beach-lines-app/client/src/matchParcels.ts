import type { Parcel } from "./api";

/** Matches the way the service does: letters and digits only, from the start of either number. */
export function matchParcels(all: Parcel[], query: string): Parcel[] {
  const prefix = query.replace(/[^\p{L}\p{N}]/gu, "").toUpperCase();
  if (prefix.length < 4) return [];
  return all.filter((p) => [p.pin, p.altPin].some((n) => n?.toUpperCase().startsWith(prefix))).slice(0, 20);
}
