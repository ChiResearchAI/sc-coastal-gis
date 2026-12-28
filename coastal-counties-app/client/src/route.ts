import { useEffect, useState } from "react";

export interface Route { indicator: string; county: string | null; report: boolean }

export const DEFAULT_INDICATOR = "population";

export function read(search: string): Route {
  const params = new URLSearchParams(search);
  const county = params.get("county");
  return {
    indicator: params.get("indicator") ?? DEFAULT_INDICATOR,
    county,
    report: county !== null && params.has("report"),
  };
}

export function href({ indicator, county, report }: Route): string {
  const params = new URLSearchParams();
  if (indicator !== DEFAULT_INDICATOR) params.set("indicator", indicator);
  if (county) params.set("county", county);
  if (county && report) params.set("report", "1");
  return params.size ? `${import.meta.env.BASE_URL}?${params}` : import.meta.env.BASE_URL;
}

/** The view lives in the address bar, so it can be bookmarked and shared. */
export function useRoute(): [Route, (next: Partial<Route>) => void] {
  const [route, setRoute] = useState(() => read(location.search));
  useEffect(() => {
    const sync = () => setRoute(read(location.search));
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, []);
  return [route, (change) => {
    const next = { ...route, ...change };
    history.pushState(null, "", href(next));
    setRoute(next);
  }];
}
