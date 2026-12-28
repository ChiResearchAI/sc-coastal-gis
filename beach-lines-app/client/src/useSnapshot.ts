import { useEffect, useState } from "react";
import { api, type BeachSnapshot, type ParcelSnapshot } from "./api";
import type { Selection } from "./selection";

export type Snapshot =
  | { kind: "beach"; beach: BeachSnapshot }
  | { kind: "parcel"; parcel: ParcelSnapshot; beach: BeachSnapshot };
export type Loadable = { state: "idle" | "loading" | "failed" } | { state: "ready"; snapshot: Snapshot };

export function useSnapshot(selection: Selection): Loadable {
  const [result, setResult] = useState<Loadable>({ state: "idle" });
  const kind = selection?.kind;
  const id = selection?.id;

  useEffect(() => {
    if (!kind || !id) return setResult({ state: "idle" });
    const abort = new AbortController();
    setResult({ state: "loading" });
    const load: Promise<Snapshot> = kind === "beach"
      ? api.beachSnapshot(id, abort.signal).then((beach) => ({ kind, beach }))
      : api.parcelSnapshot(id, abort.signal).then((parcel) => ({ kind, parcel, beach: parcel.beach }));
    load.then(
      (snapshot) => setResult({ state: "ready", snapshot }),
      () => { if (!abort.signal.aborted) setResult({ state: "failed" }); });
    return () => abort.abort();
  }, [kind, id]);

  return result;
}
