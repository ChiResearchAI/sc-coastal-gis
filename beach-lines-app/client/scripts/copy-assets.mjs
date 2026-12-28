// Copies the Esri and Calcite assets next to the app so nothing is loaded from a CDN.
import { cp } from "node:fs/promises";

const packages = {
  "node_modules/@arcgis/core/assets": "public/assets/arcgis",
  "node_modules/@arcgis/map-components/dist/cdn/assets": "public/assets/map-components/assets",
  "node_modules/@esri/calcite-components/dist/cdn/assets": "public/assets/calcite/assets",
};
for (const [from, to] of Object.entries(packages)) await cp(from, to, { recursive: true });
