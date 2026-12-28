import type { ArcgisMap } from "@arcgis/map-components/components/arcgis-map";
import Map from "@arcgis/core/Map.js";
import Extent from "@arcgis/core/geometry/Extent.js";
import ColorBackground from "@arcgis/core/webmap/background/ColorBackground.js";
import SimpleFillSymbol from "@arcgis/core/symbols/SimpleFillSymbol.js";
import type MapView from "@arcgis/core/views/MapView.js";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Selection } from "../selection";
import { createBasemap, createLayers } from "./layers";

const COAST = new Extent({ xmin: -81.1, ymin: 31.95, xmax: -78.45, ymax: 33.95, spatialReference: { wkid: 4326 } });

/** The imagery has no pictures of open water, so this shows there instead. */
const OPEN_WATER = new ColorBackground({ color: "#2f5f6f" });

interface Props {
  selection: Selection;
  showEarlier?: boolean;
  /** Leave out for a still map, such as the one in the report. */
  onSelect?: (selection: Selection) => void;
  /** Called once the selected place is drawn. */
  onDrawn?: (view: MapView) => void;
}

export function BeachMap({ selection, showEarlier = false, onSelect, onDrawn }: Props) {
  const element = useRef<ArcgisMap>(null);
  const layers = useMemo(createLayers, []);
  const map = useMemo(() => new Map({ basemap: createBasemap(), layers: Object.values(layers) }), [layers]);
  const [view, setView] = useState<MapView | null>(null);

  useEffect(() => {
    layers.earlierBaseline.visible = showEarlier;
    layers.earlierSetback.visible = showEarlier;
  }, [layers, showEarlier]);

  useEffect(() => {
    if (!view) return;
    let stale = false;
    (async () => {
      if (!selection) return void view.goTo(COAST);
      const layer = selection.kind === "beach" ? layers.beaches : layers.parcels;
      const { features } = await layer.queryFeatures({
        objectIds: [selection.id], returnGeometry: true, outSpatialReference: view.spatialReference,
      });
      const target = features[0];
      if (stale || !target?.geometry?.extent) return;
      const center = target.geometry.extent.expand(selection.kind === "beach" ? 1.1 : 5);
      await view.goTo(center, { animate: !matchMedia("(prefers-reduced-motion: reduce)").matches });
      if (stale) return;
      view.graphics.removeAll();
      if (selection.kind === "parcel") {
        target.symbol = new SimpleFillSymbol({ color: [0, 220, 255, 0.25], outline: { color: "#00dcff", width: 2.5 } });
        view.graphics.add(target);
      }
      onDrawn?.(view);
    })().catch((error) => { if (!stale && error?.name !== "AbortError") console.error("Map move failed", error); });
    return () => { stale = true; view.graphics.removeAll(); };
  }, [view, selection?.kind, selection?.id]);

  const select = async (event: ArcgisMap["arcgisViewClick"]) => {
    if (!onSelect || !view) return;
    const at = { geometry: event.detail.mapPoint, outFields: ["OBJECTID"], returnGeometry: false };
    const parcels = await layers.parcels.queryObjectIds(at);
    if (parcels?.length) return onSelect({ kind: "parcel", id: Number(parcels[0]) });
    const beaches = await layers.beaches.queryObjectIds({ geometry: event.detail.mapPoint });
    if (beaches?.length) onSelect({ kind: "beach", id: Number(beaches[0]) });
  };

  return (
    <arcgis-map
      ref={element}
      map={map}
      extent={COAST}
      background={OPEN_WATER}
      aria-label="Map of South Carolina's beachfront lines"
      onarcgisViewReadyChange={() => setView(element.current?.view ?? null)}
      onarcgisViewClick={select}
    >
      {onSelect && <arcgis-zoom slot="top-left" />}
      {onSelect && <arcgis-home slot="top-left" />}
      <arcgis-scale-bar slot="bottom-left" unit="imperial" />
    </arcgis-map>
  );
}
