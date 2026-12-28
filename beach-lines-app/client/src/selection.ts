import { useEffect, useState } from "react";

export type Selection = { kind: "beach" | "parcel"; id: number } | null;
export interface Route { selection: Selection; report: boolean }

function read(): Route {
  const params = new URLSearchParams(location.search);
  for (const kind of ["parcel", "beach"] as const) {
    const id = Number(params.get(kind));
    if (Number.isInteger(id) && id > 0) return { selection: { kind, id }, report: params.has("report") };
  }
  return { selection: null, report: false };
}

export function href({ selection, report }: Route): string {
  if (!selection) return import.meta.env.BASE_URL;
  return `${import.meta.env.BASE_URL}?${selection.kind}=${selection.id}${report ? "&report" : ""}`;
}

/** The selection lives in the address bar, so every view can be bookmarked and shared. */
export function useRoute(): [Route, (next: Route) => void] {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const sync = () => setRoute(read());
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, []);
  return [route, (next) => { history.pushState(null, "", href(next)); setRoute(next); }];
}
