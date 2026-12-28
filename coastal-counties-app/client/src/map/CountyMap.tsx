import type { ArcgisMap } from "@arcgis/map-components/components/arcgis-map";
import Basemap from "@arcgis/core/Basemap.js";
import Map from "@arcgis/core/Map.js";
import { watch, whenOnce } from "@arcgis/core/core/reactiveUtils.js";
import Extent from "@arcgis/core/geometry/Extent.js";
import type Point from "@arcgis/core/geometry/Point.js";
import type Polygon from "@arcgis/core/geometry/Polygon.js";
import * as centroid from "@arcgis/core/geometry/operators/centroidOperator.js";
import GeoJSONLayer from "@arcgis/core/layers/GeoJSONLayer.js";
import TileLayer from "@arcgis/core/layers/TileLayer.js";
import UniqueValueRenderer from "@arcgis/core/renderers/UniqueValueRenderer.js";
import SimpleFillSymbol from "@arcgis/core/symbols/SimpleFillSymbol.js";
import type MapView from "@arcgis/core/views/MapView.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { SHAPES_URL } from "../api";
import type { MapClass } from "../classes";

const COAST = new Extent({ xmin: -81.55, ymin: 32.0, xmax: -78.5, ymax: 34.25, spatialReference: { wkid: 4326 } });
const canvas = (name: string) =>
  new TileLayer({ url: `https://services.arcgisonline.com/arcgis/rest/services/Canvas/${name}/MapServer` });

interface Label { name: string; left: string; top: string }

/** County names sit above the map as page text, so they stay sharp and need no font service. */
function Labels({ labels }: { labels: Label[] }) {
  return (
    <div className="county-names" aria-hidden="true">
      {labels.map((l) => <span key={l.name} data-name={l.name} style={{ left: l.left, top: l.top }}>{l.name}</span>)}
    </div>
  );
}

function place(view: MapView, centers: { name: string; at: Point }[]): Label[] {
  return centers.flatMap(({ name, at }) => {
    const spot = view.toScreen(at);
    return spot ? [{ name, left: `${(spot.x / view.width) * 100}%`, top: `${(spot.y / view.height) * 100}%` }] : [];
  });
}

interface Props {
  classes: MapClass[];
  selected: string | null;
  label: string;
  /** Leave out for a still picture, such as the one in the report. */
  onSelect?: (fips: string) => void;
}

export function CountyMap({ classes, selected, label, onSelect }: Props) {
  const element = useRef<ArcgisMap>(null);
  const [view, setView] = useState<MapView | null>(null);
  const [labels, setLabels] = useState<Label[]>([]);
  const [picture, setPicture] = useState<string>();
  const still = !onSelect;

  const layer = useMemo(() => new GeoJSONLayer({
    url: new URL(SHAPES_URL, location.origin).href, outFields: ["fips", "name"], popupEnabled: false, title: "Counties",
  }), []);
  const map = useMemo(() => new Map({
    basemap: new Basemap({
      title: "Light gray", baseLayers: [canvas("World_Light_Gray_Base")],
    }),
    layers: [layer],
  }), [layer]);

  useEffect(() => {
    const outline = { color: "#ffffff", width: 1.25 };
    layer.renderer = new UniqueValueRenderer({
      field: "fips",
      uniqueValueInfos: classes.flatMap((c) => c.fips.map((value) => ({ value, symbol: new SimpleFillSymbol({ color: c.color, outline }) }))),
    });
  }, [layer, classes]);

  useEffect(() => {
    if (!view) return;
    let stop = () => {};
    let gone = false;
    (async () => {
      const { features } = await layer.queryFeatures({ where: "1=1", returnGeometry: true, outFields: ["fips", "name"], outSpatialReference: view.spatialReference });
      if (gone) return;
      const centers = features.flatMap((f) => {
        const at = centroid.execute(f.geometry as Polygon);
        return at ? [{ name: String(f.attributes.name), at }] : [];
      });
      const handle = watch(() => [view.extent, view.width, view.height], () => setLabels(place(view, centers)), { initial: true });
      stop = () => handle.remove();
      // Drawn above the layer, so the neighbors' outlines don't cover it.
      view.graphics.removeAll();
      const chosen = features.find((f) => f.attributes.fips === selected);
      if (chosen) {
        chosen.symbol = new SimpleFillSymbol({ color: [0, 0, 0, 0], outline: { color: "#191919", width: 3 } });
        view.graphics.add(chosen);
      }
      if (!still) return;
      await whenOnce(() => !view.updating);
      if (gone) return;
      const shot = await view.takeScreenshot({ width: 1400, height: 1000 });
      if (gone) return;
      stop(); // The names keep their places once the live map is replaced by the picture.
      setPicture(shot.dataUrl);
    })().catch((error) => { if (!gone) console.error("The county map could not be drawn", error); });
    return () => { gone = true; stop(); };
  }, [view, layer, still, selected]);

  const pick = async (event: ArcgisMap["arcgisViewClick"]) => {
    if (!onSelect) return;
    const { features } = await layer.queryFeatures({ geometry: event.detail.mapPoint, outFields: ["fips"], returnGeometry: false });
    if (features[0]) onSelect(String(features[0].attributes.fips));
  };

  if (picture) return <div className="map-frame"><img src={picture} alt={label} /><Labels labels={labels} /></div>;
  return (
    <div className="map-frame">
      <arcgis-map
        ref={element} map={map} extent={COAST} aria-label={label}
        onarcgisViewReadyChange={() => setView(element.current?.view ?? null)}
        onarcgisViewClick={pick}
      >
        {onSelect && <arcgis-zoom slot="top-left" />}
        {onSelect && <arcgis-home slot="top-left" />}
      </arcgis-map>
      <Labels labels={labels} />
    </div>
  );
}
