// Answers the same questions as the C# service, from files that scripts/export-saved.mjs took from it.
import Point from "@arcgis/core/geometry/Point.js";
import Polygon from "@arcgis/core/geometry/Polygon.js";
import { distanceExecute } from "@arcgis/core/geometry/operators/distanceOperator.js";
import { lngLatToXY } from "@arcgis/core/geometry/support/webMercatorUtils.js";
import { ApiError, type About, type AddressResult, type Beach, type BeachSnapshot, type Parcel, type ParcelSnapshot } from "./api";
import { matchParcels } from "./matchParcels";

type SavedParcel = Omit<ParcelSnapshot, "beach"> & { beachId: number };

/** Parcels are saved in files of this many ids, so one selection reads one small file. */
const GROUP = 250;
const PARCELS = "https://gis.des.sc.gov/gisserver/rest/services/Shorelines/MapServer/10";

async function file<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/${path}.json`, { signal });
  if (!response.ok) throw new ApiError(response.status);
  return response.json() as Promise<T>;
}

let numbers: Promise<Parcel[]> | undefined;
const parcelNumbers = () =>
  numbers ??= file<Parcel[]>("parcel-numbers").catch((error) => { numbers = undefined; throw error; });

interface Geocoded { result: { addressMatches: { matchedAddress: string; coordinates: { x: number; y: number } }[] } }

/** The U.S. Census geocoder answers other sites' pages only as a script, not through fetch. */
function geocode(address: string): Promise<Geocoded> {
  return new Promise((resolve, reject) => {
    const name = `geocoded${crypto.randomUUID().replaceAll("-", "")}`;
    const script = document.createElement("script");
    const done = () => { clearTimeout(timer); script.remove(); Reflect.deleteProperty(window, name); };
    const fail = () => { done(); reject(new ApiError(503)); };
    const timer = setTimeout(fail, 15_000);
    Reflect.set(window, name, (answer: Geocoded) => { done(); resolve(answer); });
    script.onerror = fail;
    script.src = "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?" +
      new URLSearchParams({ address, benchmark: "Public_AR_Current", format: "jsonp", callback: name });
    document.head.append(script);
  });
}

/** Asks the State's parcel layer for parcels within 200 feet and puts the closest first, as the service does. */
async function parcelsNear(longitude: number, latitude: number): Promise<number[]> {
  const response = await fetch(`${PARCELS}/query?` + new URLSearchParams({
    geometry: `${longitude},${latitude}`, geometryType: "esriGeometryPoint", inSR: "4326",
    spatialRel: "esriSpatialRelIntersects", distance: "200", units: "esriSRUnit_Foot",
    outFields: "OBJECTID", outSR: "3857", f: "json",
  }));
  const body = await response.json() as { features?: { attributes: { OBJECTID: number }; geometry?: { rings: number[][][] } }[] };
  if (!response.ok || !body.features) throw new ApiError(503);
  const spatialReference = { wkid: 3857 };
  const [x, y] = lngLatToXY(longitude, latitude);
  const point = new Point({ x, y, spatialReference });
  return body.features
    .flatMap((f) => f.geometry
      ? [{ id: f.attributes.OBJECTID, away: distanceExecute(point, new Polygon({ rings: f.geometry.rings, spatialReference })) }] : [])
    .sort((a, b) => a.away - b.away)
    .slice(0, 12)
    .map((p) => p.id);
}

export const savedApi = {
  about: () => file<About>("about"),
  beaches: () => file<Beach[]>("beaches"),
  parcels: async (q: string) => matchParcels(await parcelNumbers(), q),
  address: async (q: string): Promise<AddressResult> => {
    const match = (await geocode(q)).result.addressMatches[0];
    if (!match) throw new ApiError(404);
    const [ids, all] = await Promise.all([parcelsNear(match.coordinates.x, match.coordinates.y), parcelNumbers()]);
    const known = new Map(all.map((p) => [p.id, p]));
    return { matchedAddress: match.matchedAddress, nearbyParcels: ids.flatMap((id) => known.get(id) ?? []) };
  },
  beachSnapshot: (id: number, signal?: AbortSignal) => file<BeachSnapshot>(`beaches/${id}`, signal),
  parcelSnapshot: async (id: number, signal?: AbortSignal): Promise<ParcelSnapshot> => {
    const found = (await file<SavedParcel[]>(`parcels/${Math.floor(id / GROUP)}`, signal)).find((p) => p.parcel.id === id);
    if (!found) throw new ApiError(404);
    const { beachId, ...parcel } = found;
    return { ...parcel, beach: await file<BeachSnapshot>(`beaches/${beachId}`, signal) };
  },
};
