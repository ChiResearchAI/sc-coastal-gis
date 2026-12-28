import Basemap from "@arcgis/core/Basemap.js";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";
import TileLayer from "@arcgis/core/layers/TileLayer.js";
import SimpleRenderer from "@arcgis/core/renderers/SimpleRenderer.js";
import SimpleFillSymbol from "@arcgis/core/symbols/SimpleFillSymbol.js";
import SimpleLineSymbol from "@arcgis/core/symbols/SimpleLineSymbol.js";

const SHORELINES = "https://gis.des.sc.gov/gisserver/rest/services/Shorelines/MapServer";
// Public-domain U.S. Geological Survey imagery. It needs no account or key.
const IMAGERY = "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer";

/** The State shows its lines only when zoomed in further than a long island needs. */
const LINES_FROM = 600_000;

export const BASELINE_COLOR = "#ffd23f";
export const SETBACK_COLOR = "#ff5fa2";

// Beaches whose lines were re-established in 2026, as the older layers spell them.
const REESTABLISHED = [
  "Daufuskie Island", "Hilton Head Island", "Bay Point", "St. Phillips Island", "Little Capers",
  "Little Capers N", "Bull Point", "Pritchards Island", "Fripp Island", "Hunting Island State Park", "Harbor Island",
];
const reestablishedOnly = `Beach IN (${REESTABLISHED.map((name) => `'${name}'`).join(",")})`;

const line = (color: string, style: "solid" | "short-dash", width: number) =>
  new SimpleRenderer({ symbol: new SimpleLineSymbol({ color, style, width, cap: "round" }) });

const outline = (color: string, width: number) =>
  new SimpleRenderer({ symbol: new SimpleFillSymbol({ color: [0, 0, 0, 0], outline: { color, width } }) });

export function createLayers() {
  const layer = (id: number, options: ConstructorParameters<typeof FeatureLayer>[0]) =>
    new FeatureLayer({ url: `${SHORELINES}/${id}`, popupEnabled: false, outFields: [], ...options });
  return {
    beaches: layer(11, { renderer: outline("#ffffff", 1.2), title: "Beach areas" }),
    parcels: layer(10, { renderer: outline("rgba(255,255,255,0.7)", 0.7), title: "Parcels", minScale: 12000 }),
    earlierBaseline: layer(2, {
      renderer: line(BASELINE_COLOR, "short-dash", 1.8), definitionExpression: reestablishedOnly,
      title: "Earlier baseline", visible: false,
    }),
    earlierSetback: layer(3, {
      renderer: line(SETBACK_COLOR, "short-dash", 1.8), definitionExpression: reestablishedOnly,
      title: "Earlier setback line", visible: false,
    }),
    baseline: layer(12, { renderer: line(BASELINE_COLOR, "solid", 3), title: "Baseline", minScale: LINES_FROM }),
    setback: layer(13, { renderer: line(SETBACK_COLOR, "solid", 3), title: "Setback line", minScale: LINES_FROM }),
  };
}

export type BeachLayers = ReturnType<typeof createLayers>;

export const createBasemap = () => new Basemap({
  title: "Aerial imagery",
  baseLayers: [new TileLayer({ url: IMAGERY })],
});
